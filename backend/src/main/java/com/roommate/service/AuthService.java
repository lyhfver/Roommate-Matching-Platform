package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.roommate.common.BizException;
import com.roommate.common.ResultCode;
import com.roommate.common.constant.UserStatus;
import com.roommate.dto.request.AdminLoginRequest;
import com.roommate.dto.request.LoginRequest;
import com.roommate.dto.request.RegisterRequest;
import com.roommate.dto.request.ResetPasswordRequest;
import com.roommate.dto.vo.LoginResponse;
import com.roommate.dto.vo.UserVO;
import com.roommate.entity.Admin;
import com.roommate.entity.User;
import com.roommate.mapper.AdminMapper;
import com.roommate.mapper.UserMapper;
import com.roommate.security.JwtUtil;
import com.roommate.security.LoginUser;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

/**
 * 认证服务：注册、登录、密码找回
 */
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserMapper userMapper;
    private final AdminMapper adminMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    /**
     * 用户注册（注册成功即登录）
     */
    @Transactional
    public LoginResponse register(RegisterRequest req) {
        Long exists = userMapper.selectCount(
                new LambdaQueryWrapper<User>().eq(User::getPhone, req.getPhone()));
        if (exists > 0) {
            throw new BizException("该手机号已注册，请直接登录");
        }
        User user = new User();
        user.setPhone(req.getPhone());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setNickname(req.getNickname());
        user.setGender(req.getGender() == null ? 0 : req.getGender());
        user.setSecurityQuestion(req.getSecurityQuestion());
        user.setSecurityAnswer(passwordEncoder.encode(req.getSecurityAnswer()));
        user.setRealNameVerified(0);
        user.setStatus(UserStatus.NORMAL);
        userMapper.insert(user);

        UserVO vo = UserVO.of(user);
        return new LoginResponse(jwtUtil.generate(user.getId(), LoginUser.ROLE_USER, user.getNickname()), vo);
    }

    /**
     * 用户登录
     */
    public LoginResponse login(LoginRequest req) {
        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getPhone, req.getPhone()));
        if (user == null || !passwordEncoder.matches(req.getPassword(), user.getPassword())) {
            throw new BizException("手机号或密码错误");
        }
        if (UserStatus.BANNED == user.getStatus()) {
            throw new BizException("账号已被封禁，如有疑问请联系平台运营者");
        }
        UserVO vo = UserVO.of(user);
        return new LoginResponse(jwtUtil.generate(user.getId(), LoginUser.ROLE_USER, user.getNickname()), vo);
    }

    /**
     * 管理员登录
     */
    public Map<String, Object> adminLogin(AdminLoginRequest req) {
        Admin admin = adminMapper.selectOne(
                new LambdaQueryWrapper<Admin>().eq(Admin::getUsername, req.getUsername()));
        if (admin == null || !passwordEncoder.matches(req.getPassword(), admin.getPassword())) {
            throw new BizException("账号或密码错误");
        }
        if (admin.getStatus() == null || admin.getStatus() != 1) {
            throw new BizException("该管理员账号已被禁用");
        }
        String token = jwtUtil.generate(admin.getId(), LoginUser.ROLE_ADMIN, admin.getNickname());
        Map<String, Object> data = new HashMap<>();
        data.put("token", token);
        Map<String, Object> adminInfo = new HashMap<>();
        adminInfo.put("id", admin.getId());
        adminInfo.put("username", admin.getUsername());
        adminInfo.put("nickname", admin.getNickname());
        data.put("admin", adminInfo);
        return data;
    }

    /**
     * 查询密保问题（用于找回密码）
     */
    public String securityQuestion(String phone) {
        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getPhone, phone));
        if (user == null) {
            throw new BizException("该手机号未注册");
        }
        return user.getSecurityQuestion();
    }

    /**
     * 验证密保答案（找回密码第二步，答案错误当场提示，通过后才允许重置）
     */
    public void verifySecurityAnswer(String phone, String securityAnswer) {
        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getPhone, phone));
        if (user == null) {
            throw new BizException("该手机号未注册");
        }
        if (!passwordEncoder.matches(securityAnswer, user.getSecurityAnswer())) {
            throw new BizException("密保答案不正确");
        }
    }

    /**
     * 密保验证后重置密码
     */
    @Transactional
    public void resetPassword(ResetPasswordRequest req) {
        User user = userMapper.selectOne(
                new LambdaQueryWrapper<User>().eq(User::getPhone, req.getPhone()));
        if (user == null) {
            throw new BizException("该手机号未注册");
        }
        if (!passwordEncoder.matches(req.getSecurityAnswer(), user.getSecurityAnswer())) {
            throw new BizException(ResultCode.FAIL, "密保答案不正确");
        }
        user.setPassword(passwordEncoder.encode(req.getNewPassword()));
        userMapper.updateById(user);
    }
}
