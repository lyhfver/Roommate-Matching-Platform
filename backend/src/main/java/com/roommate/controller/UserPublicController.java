package com.roommate.controller;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.vo.PostVO;
import com.roommate.dto.vo.UserBriefVO;
import com.roommate.service.PostService;
import com.roommate.service.UserService;
import com.roommate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 用户公开信息接口（登录用户可访问）
 */
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserPublicController {

    private final UserService userService;
    private final PostService postService;

    /** 用户简要信息（不含手机号等敏感字段） */
    @GetMapping("/{id}")
    public Result<UserBriefVO> brief(@PathVariable Long id) {
        return Result.ok(userService.getBrief(id));
    }

    /** 该用户发布的帖子列表（公开「招募中」状态） */
    @GetMapping("/{id}/posts")
    public Result<PageResult<PostVO>> posts(@PathVariable Long id,
                                            @RequestParam(defaultValue = "1") int page,
                                            @RequestParam(defaultValue = "10") int size) {
        return Result.ok(postService.pageByUser(id, SecurityUtil.currentId(), page, size));
    }
}
