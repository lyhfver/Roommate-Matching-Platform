package com.roommate.controller;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.vo.PostVO;
import com.roommate.service.FavoriteService;
import com.roommate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 收藏接口
 */
@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService favoriteService;

    /** 收藏列表 */
    @GetMapping
    public Result<PageResult<PostVO>> list(@RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "10") int size) {
        return Result.ok(favoriteService.list(SecurityUtil.currentId(), page, size));
    }

    /** 收藏帖子 */
    @PostMapping("/{postId}")
    public Result<Void> add(@PathVariable Long postId) {
        favoriteService.add(SecurityUtil.currentId(), postId);
        return Result.ok("收藏成功", null);
    }

    /** 取消收藏 */
    @DeleteMapping("/{postId}")
    public Result<Void> remove(@PathVariable Long postId) {
        favoriteService.remove(SecurityUtil.currentId(), postId);
        return Result.ok("已取消收藏", null);
    }
}
