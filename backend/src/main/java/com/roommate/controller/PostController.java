package com.roommate.controller;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.request.PostCreateRequest;
import com.roommate.dto.request.PostQueryRequest;
import com.roommate.dto.vo.PostVO;
import com.roommate.service.BrowseHistoryService;
import com.roommate.service.PostService;
import com.roommate.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 合租招募帖子接口
 */
@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;
    private final BrowseHistoryService historyService;

    /**
     * 公开列表：多维筛选 + 标签点击组合筛选 + 排序
     */
    @GetMapping
    public Result<PageResult<PostVO>> page(@Valid PostQueryRequest query) {
        return Result.ok(postService.page(query, SecurityUtil.currentId()));
    }

    /**
     * 帖子详情（登录用户自动记录浏览历史）
     */
    @GetMapping("/{id}")
    public Result<PostVO> detail(@PathVariable Long id) {
        Long viewerId = SecurityUtil.currentId();
        PostVO vo = postService.detail(id, viewerId);
        if (viewerId != null && !viewerId.equals(vo.getPoster().getId())) {
            historyService.record(viewerId, id);
        }
        return Result.ok(vo);
    }

    /**
     * 我的帖子
     */
    @GetMapping("/mine")
    public Result<PageResult<PostVO>> mine(@RequestParam(required = false) Integer status,
                                           @RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "10") int size) {
        return Result.ok(postService.mine(SecurityUtil.currentId(), status, page, size));
    }

    /**
     * 发布帖子（状态为待审核）
     */
    @PostMapping
    public Result<PostVO> create(@Valid @RequestBody PostCreateRequest req) {
        return Result.ok("发布成功，等待平台审核", postService.create(SecurityUtil.currentId(), req));
    }

    /**
     * 编辑帖子（编辑后重新进入待审核）
     */
    @PutMapping("/{id}")
    public Result<PostVO> update(@PathVariable Long id, @Valid @RequestBody PostCreateRequest req) {
        return Result.ok("修改成功，等待平台审核", postService.update(SecurityUtil.currentId(), id, req));
    }

    /**
     * 发帖人主动下架
     */
    @DeleteMapping("/{id}/offline")
    public Result<Void> offline(@PathVariable Long id) {
        postService.offline(SecurityUtil.currentId(), id);
        return Result.ok("已下架", null);
    }
}
