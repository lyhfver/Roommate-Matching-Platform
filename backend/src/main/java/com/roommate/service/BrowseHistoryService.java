package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.roommate.common.PageResult;
import com.roommate.dto.vo.PostVO;
import com.roommate.entity.BrowseHistory;
import com.roommate.entity.Post;
import com.roommate.mapper.BrowseHistoryMapper;
import com.roommate.mapper.PostMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 浏览记录服务
 */
@Service
@RequiredArgsConstructor
public class BrowseHistoryService {

    private final BrowseHistoryMapper historyMapper;
    private final PostMapper postMapper;
    private final PostService postService;

    /**
     * 记录浏览（同一用户同一帖子仅保留最新一条）
     */
    @Transactional
    public void record(Long userId, Long postId) {
        historyMapper.delete(new LambdaQueryWrapper<BrowseHistory>()
                .eq(BrowseHistory::getUserId, userId)
                .eq(BrowseHistory::getPostId, postId));
        BrowseHistory history = new BrowseHistory();
        history.setUserId(userId);
        history.setPostId(postId);
        historyMapper.insert(history);
    }

    /**
     * 浏览历史列表（按最近浏览时间倒序）
     */
    public PageResult<PostVO> list(Long userId, int pageNum, int pageSize) {
        Page<BrowseHistory> p = historyMapper.selectPage(new Page<>(pageNum, pageSize),
                new LambdaQueryWrapper<BrowseHistory>()
                        .eq(BrowseHistory::getUserId, userId)
                        .orderByDesc(BrowseHistory::getViewTime));
        List<Long> postIds = p.getRecords().stream().map(BrowseHistory::getPostId).toList();
        List<Post> posts = postIds.isEmpty() ? List.of() : postMapper.selectBatchIds(postIds);
        // 保持浏览时间倒序
        Map<Long, Integer> order = new HashMap<>();
        for (int i = 0; i < p.getRecords().size(); i++) {
            order.put(p.getRecords().get(i).getPostId(), i);
        }
        posts.sort(Comparator.comparingInt((Post post) -> order.get(post.getId())));
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(),
                postService.assembleForExternal(posts, userId));
    }
}
