package com.roommate.task;

import com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper;
import com.roommate.common.constant.PostStatus;
import com.roommate.entity.Post;
import com.roommate.mapper.PostMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * 定时任务：将超过有效期的「招募中」帖子置为「已过期」
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class PostExpireTask {

    private final PostMapper postMapper;

    /** 每小时执行一次 */
    @Scheduled(cron = "0 0 * * * *")
    public void expirePosts() {
        int updated = postMapper.update(null, new LambdaUpdateWrapper<Post>()
                .eq(Post::getStatus, PostStatus.ACTIVE)
                .lt(Post::getValidUntil, LocalDate.now())
                .set(Post::getStatus, PostStatus.EXPIRED)
                .set(Post::getRejectReason, "帖子已过期"));
        if (updated > 0) {
            log.info("定时任务：已将 {} 条过期帖子置为已过期", updated);
        }
    }
}
