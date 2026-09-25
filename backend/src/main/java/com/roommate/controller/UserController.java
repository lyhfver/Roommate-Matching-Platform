package com.roommate.controller;

import com.roommate.common.Result;
import com.roommate.dto.request.ChangePasswordRequest;
import com.roommate.dto.request.RealNameRequest;
import com.roommate.dto.request.UpdateProfileRequest;
import com.roommate.dto.request.UpdateTagsRequest;
import com.roommate.dto.vo.TagVO;
import com.roommate.dto.vo.UserVO;
import com.roommate.service.UserService;
import com.roommate.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 个人中心接口
 */
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /** 当前用户信息（含标签） */
    @GetMapping("/me")
    public Result<UserVO> me() {
        return Result.ok(userService.getMe(SecurityUtil.currentId()));
    }

    /** 更新个人资料 */
    @PutMapping("/profile")
    public Result<UserVO> updateProfile(@Valid @RequestBody UpdateProfileRequest req) {
        return Result.ok("保存成功", userService.updateProfile(SecurityUtil.currentId(), req));
    }

    /** 实名认证 */
    @PutMapping("/realname")
    public Result<UserVO> realName(@Valid @RequestBody RealNameRequest req) {
        return Result.ok("实名认证成功", userService.realNameVerify(SecurityUtil.currentId(), req));
    }

    /** 我的生活方式标签 */
    @GetMapping("/tags")
    public Result<List<TagVO>> myTags() {
        return Result.ok(userService.listTags(SecurityUtil.currentId()));
    }

    /** 更新生活方式标签 */
    @PutMapping("/tags")
    public Result<List<TagVO>> updateTags(@Valid @RequestBody UpdateTagsRequest req) {
        return Result.ok("标签已更新", userService.updateTags(SecurityUtil.currentId(), req));
    }

    /** 修改密码 */
    @PutMapping("/password")
    public Result<Void> changePassword(@Valid @RequestBody ChangePasswordRequest req) {
        userService.changePassword(SecurityUtil.currentId(), req);
        return Result.ok("密码修改成功", null);
    }
}
