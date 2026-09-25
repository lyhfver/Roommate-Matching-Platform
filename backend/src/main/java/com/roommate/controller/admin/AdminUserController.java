package com.roommate.controller.admin;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.request.ReasonRequest;
import com.roommate.dto.vo.UserVO;
import com.roommate.service.AdminService;
import com.roommate.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 管理端-用户管理
 */
@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final AdminService adminService;

    /** 用户列表 */
    @GetMapping
    public Result<PageResult<UserVO>> page(@RequestParam(required = false) String keyword,
                                           @RequestParam(required = false) Integer status,
                                           @RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "10") int size) {
        return Result.ok(adminService.pageUsers(keyword, status, page, size));
    }

    /** 封禁用户 */
    @PostMapping("/{id}/ban")
    public Result<Void> ban(@PathVariable Long id, @Valid @RequestBody ReasonRequest req) {
        adminService.banUser(id, SecurityUtil.currentId(), req.getReason());
        return Result.ok("已封禁，其招募中帖子已同步下架", null);
    }

    /** 解除封禁 */
    @PostMapping("/{id}/unban")
    public Result<Void> unban(@PathVariable Long id) {
        adminService.unbanUser(id, SecurityUtil.currentId());
        return Result.ok("已解除封禁", null);
    }
}
