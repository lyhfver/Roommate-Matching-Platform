package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.roommate.common.BizException;
import com.roommate.dto.request.ChangePasswordRequest;
import com.roommate.dto.request.RealNameRequest;
import com.roommate.dto.request.UpdateProfileRequest;
import com.roommate.dto.request.UpdateTagsRequest;
import com.roommate.dto.vo.TagVO;
import com.roommate.dto.vo.UserVO;
import com.roommate.entity.TagDict;
import com.roommate.entity.User;
import com.roommate.entity.UserTag;
import com.roommate.mapper.TagDictMapper;
import com.roommate.mapper.UserMapper;
import com.roommate.mapper.UserTagMapper;
import com.roommate.matching.MatchService;
import com.roommate.util.IdCardUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * 用户服务：个人资料、实名认证、生活方式标签、密码修改
 */
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserMapper userMapper;
    private final UserTagMapper userTagMapper;
    private final TagDictMapper tagDictMapper;
    private final PasswordEncoder passwordEncoder;
    private final MatchService matchService;

    public User requireUser(Long userId) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BizException("用户不存在");
        }
        return user;
    }

    /**
     * 用户公开信息（不含手机号等敏感字段，供会话占位等场景使用）
     */
    public com.roommate.dto.vo.UserBriefVO getBrief(Long userId) {
        User user = requireUser(userId);
        return new com.roommate.dto.vo.UserBriefVO(user.getId(), user.getNickname(), user.getAvatar(),
                user.getGender(), user.getRealNameVerified(), user.getBio());
    }

    /**
     * 当前用户信息（含标签）
     */
    public UserVO getMe(Long userId) {
        User user = requireUser(userId);
        UserVO vo = UserVO.of(user);
        vo.setTags(listTags(userId));
        return vo;
    }

    /**
     * 更新个人资料
     */
    public UserVO updateProfile(Long userId, UpdateProfileRequest req) {
        User user = requireUser(userId);
        user.setNickname(req.getNickname());
        user.setAvatar(req.getAvatar());
        if (req.getGender() != null) {
            if (req.getGender() < 0 || req.getGender() > 2) {
                throw new BizException("性别参数不正确");
            }
            user.setGender(req.getGender());
        }
        user.setBio(req.getBio());
        userMapper.updateById(user);
        return getMe(userId);
    }

    /**
     * 实名认证：姓名 + 身份证号校验（18 位 + 校验位 + 出生日期合理性）
     */
    public UserVO realNameVerify(Long userId, RealNameRequest req) {
        User user = requireUser(userId);
        if (user.getRealNameVerified() != null && user.getRealNameVerified() == 1) {
            throw new BizException("已完成实名认证，无需重复提交");
        }
        if (!IdCardUtil.isValid(req.getIdCard())) {
            throw new BizException("身份证号校验不通过，请检查后重试");
        }
        user.setRealName(req.getRealName());
        user.setIdCard(req.getIdCard().toUpperCase());
        user.setRealNameVerified(1);
        userMapper.updateById(user);
        return getMe(userId);
    }

    /**
     * 修改密码
     */
    public void changePassword(Long userId, ChangePasswordRequest req) {
        User user = requireUser(userId);
        if (!passwordEncoder.matches(req.getOldPassword(), user.getPassword())) {
            throw new BizException("原密码不正确");
        }
        user.setPassword(passwordEncoder.encode(req.getNewPassword()));
        userMapper.updateById(user);
    }

    /**
     * 查询用户标签
     */
    public List<TagVO> listTags(Long userId) {
        List<Long> tagIds = userTagMapper.selectList(
                        new LambdaQueryWrapper<UserTag>().eq(UserTag::getUserId, userId))
                .stream().map(UserTag::getTagId).toList();
        if (tagIds.isEmpty()) {
            return List.of();
        }
        return tagDictMapper.selectBatchIds(tagIds).stream()
                .map(TagVO::of)
                .toList();
    }

    /**
     * 更新生活方式标签：
     * 标签必须真实存在，且每个维度最多一个（同一维度后设置的覆盖先设置的）
     * 更新后主动清除该用户的匹配度缓存，保证立即按最新标签计算
     */
    @Transactional
    public List<TagVO> updateTags(Long userId, UpdateTagsRequest req) {
        List<TagDict> tags = tagDictMapper.selectBatchIds(req.getTagIds());
        if (tags.size() != new HashSet<>(req.getTagIds()).size()) {
            throw new BizException("存在无效的标签");
        }
        Set<String> dimensions = new HashSet<>();
        for (TagDict tag : tags) {
            if (!dimensions.add(tag.getDimension())) {
                throw new BizException("每个维度只能选择一个标签");
            }
        }
        // 全量替换
        userTagMapper.delete(new LambdaQueryWrapper<UserTag>().eq(UserTag::getUserId, userId));
        for (Long tagId : req.getTagIds()) {
            UserTag ut = new UserTag();
            ut.setUserId(userId);
            ut.setTagId(tagId);
            userTagMapper.insert(ut);
        }
        // 标签已变更：清除该用户相关的匹配度缓存
        matchService.evictUserCache(userId);
        return listTags(userId);
    }
}
