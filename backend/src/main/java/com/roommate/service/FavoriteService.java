package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.roommate.common.BizException;
import com.roommate.common.PageResult;
import com.roommate.common.constant.PostStatus;
import com.roommate.dto.vo.PostVO;
import com.roommate.entity.Favorite;
import com.roommate.entity.Post;
import com.roommate.mapper.FavoriteMapper;
import com.roommate.mapper.PostMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 收藏服务
 */
@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteMapper favoriteMapper;
    private final PostMapper postMapper;
    private final PostService postService;

    /**
     * 收藏列表（含已下架/过期帖子，便于用户知晓状态变化）
     */
    public PageResult<PostVO> list(Long userId, int pageNum, int pageSize) {
        Page<Favorite> p = favoriteMapper.selectPage(new Page<>(pageNum, pageSize),
                new LambdaQueryWrapper<Favorite>()
                        .eq(Favorite::getUserId, userId)
                        .orderByDesc(Favorite::getCreateTime));
        List<Long> postIds = p.getRecords().stream().map(Favorite::getPostId).toList();
        List<Post> posts = postIds.isEmpty() ? List.of() : postMapper.selectBatchIds(postIds);
        // 保持收藏时间倒序
        Map<Long, Integer> order = new HashMap<>();
        for (int i = 0; i < p.getRecords().size(); i++) {
            order.put(p.getRecords().get(i).getPostId(), i);
        }
        posts.sort(Comparator.comparingInt((Post post) -> order.get(post.getId())));
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(),
                postService.assembleForExternal(posts, userId));
    }

    /**
     * 收藏（幂等）
     */
    @Transactional
    public void add(Long userId, Long postId) {
        Post post = postService.requirePost(postId);
        if (post.getStatus() != PostStatus.ACTIVE) {
            throw new BizException("该帖子当前不可收藏");
        }
        Long count = favoriteMapper.selectCount(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, userId)
                .eq(Favorite::getPostId, postId));
        if (count > 0) {
            return;
        }
        Favorite favorite = new Favorite();
        favorite.setUserId(userId);
        favorite.setPostId(postId);
        favoriteMapper.insert(favorite);
        post.setFavoriteCount(post.getFavoriteCount() + 1);
        postMapper.updateById(post);
    }

    /**
     * 取消收藏（幂等）
     */
    @Transactional
    public void remove(Long userId, Long postId) {
        Favorite favorite = favoriteMapper.selectOne(new LambdaQueryWrapper<Favorite>()
                .eq(Favorite::getUserId, userId)
                .eq(Favorite::getPostId, postId));
        if (favorite == null) {
            return;
        }
        favoriteMapper.deleteById(favorite.getId());
        Post post = postMapper.selectById(postId);
        if (post != null && post.getFavoriteCount() != null && post.getFavoriteCount() > 0) {
            post.setFavoriteCount(post.getFavoriteCount() - 1);
            postMapper.updateById(post);
        }
    }
}
