package com.roommate.controller.admin;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.request.ReasonRequest;
import com.roommate.dto.vo.PostVO;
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
 * 管理端-帖子审核与管理
 */
@RestController
@RequestMapping("/api/admin/posts")
@RequiredArgsConstructor
public class AdminPostController {

    private final AdminService adminService;

    /** 帖子列表（全部状态） */
    @GetMapping
    public Result<PageResult<PostVO>> page(@RequestParam(required = false) Integer status,
                                           @RequestParam(required = false) String keyword,
                                           @RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "10") int size) {
        return Result.ok(adminService.pagePosts(status, keyword, page, size));
    }

    /** 帖子详情 */
    @GetMapping("/{id}")
    public Result<PostVO> detail(@PathVariable Long id) {
        return Result.ok(adminService.postDetail(id));
    }

    /** 审核通过 */
    @PostMapping("/{id}/approve")
    public Result<Void> approve(@PathVariable Long id) {
        adminService.approvePost(id, SecurityUtil.currentId());
        return Result.ok("审核通过，帖子已公开展示", null);
    }

    /** 审核驳回 */
    @PostMapping("/{id}/reject")
    public Result<Void> reject(@PathVariable Long id, @Valid @RequestBody ReasonRequest req) {
        adminService.rejectPost(id, SecurityUtil.currentId(), req.getReason());
        return Result.ok("已驳回", null);
    }

    /** 运营下架 */
    @PostMapping("/{id}/offline")
    public Result<Void> offline(@PathVariable Long id, @Valid @RequestBody ReasonRequest req) {
        adminService.offlinePost(id, SecurityUtil.currentId(), req.getReason());
        return Result.ok("已下架", null);
    }
}
