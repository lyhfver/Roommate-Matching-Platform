package com.roommate.controller;

import com.roommate.common.Result;
import com.roommate.dto.request.AdminLoginRequest;
import com.roommate.dto.request.LoginRequest;
import com.roommate.dto.request.RegisterRequest;
import com.roommate.dto.request.ResetPasswordRequest;
import com.roommate.dto.vo.LoginResponse;
import com.roommate.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 认证接口：注册、登录、密码找回
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /** 用户注册（成功即登录） */
    @PostMapping("/register")
    public Result<LoginResponse> register(@Valid @RequestBody RegisterRequest req) {
        return Result.ok("注册成功", authService.register(req));
    }

    /** 用户登录 */
    @PostMapping("/login")
    public Result<LoginResponse> login(@Valid @RequestBody LoginRequest req) {
        return Result.ok("登录成功", authService.login(req));
    }

    /** 管理员登录 */
    @PostMapping("/admin/login")
    public Result<Map<String, Object>> adminLogin(@Valid @RequestBody AdminLoginRequest req) {
        return Result.ok("登录成功", authService.adminLogin(req));
    }

    /** 查询密保问题（找回密码第一步） */
    @GetMapping("/security-question")
    public Result<String> securityQuestion(@RequestParam String phone) {
        return Result.ok(authService.securityQuestion(phone));
    }

    /** 验证密保答案（找回密码第二步） */
    @PostMapping("/verify-security-answer")
    public Result<Void> verifySecurityAnswer(@Valid @RequestBody com.roommate.dto.request.VerifyAnswerRequest req) {
        authService.verifySecurityAnswer(req.getPhone(), req.getSecurityAnswer());
        return Result.ok("密保验证通过", null);
    }

    /** 密保验证后重置密码 */
    @PostMapping("/reset-password")
    public Result<Void> resetPassword(@Valid @RequestBody ResetPasswordRequest req) {
        authService.resetPassword(req);
        return Result.ok("密码重置成功", null);
    }
}
