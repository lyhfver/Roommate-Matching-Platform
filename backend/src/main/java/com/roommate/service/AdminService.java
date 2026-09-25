package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.roommate.common.BizException;
import com.roommate.common.PageResult;
import com.roommate.common.constant.AdminAction;
import com.roommate.common.constant.PostStatus;
import com.roommate.common.constant.ReportStatus;
import com.roommate.common.constant.UserStatus;
import com.roommate.dto.vo.LogVO;
import com.roommate.dto.vo.PostVO;
import com.roommate.dto.vo.ReportVO;
import com.roommate.dto.vo.StatsVO;
import com.roommate.dto.vo.TrendVO;
import com.roommate.dto.vo.UserVO;
import com.roommate.entity.Admin;
import com.roommate.entity.Post;
import com.roommate.entity.Report;
import com.roommate.entity.User;
import com.roommate.mapper.AdminMapper;
import com.roommate.mapper.PostMapper;
import com.roommate.mapper.ReportMapper;
import com.roommate.mapper.UserMapper;
import com.roommate.matching.MatchService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 管理端服务：帖子审核、用户管理、举报处理、数据统计
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AdminService {

    private static final String STATS_CACHE_KEY = "admin:stats:overview";
    private static final Duration STATS_CACHE_TTL = Duration.ofSeconds(60);

    private final PostMapper postMapper;
    private final UserMapper userMapper;
    private final ReportMapper reportMapper;
    private final AdminMapper adminMapper;
    private final PostService postService;
    private final OperationLogService logService;
    private final MatchService matchService;
    private final StringRedisTemplate redisTemplate;
    private final com.fasterxml.jackson.databind.ObjectMapper objectMapper;

    // ==================== 帖子审核与管理 ====================

    /**
     * 帖子列表（全部状态，可按状态/关键词筛选）
     */
    public PageResult<PostVO> pagePosts(Integer status, String keyword, int pageNum, int pageSize) {
        LambdaQueryWrapper<Post> w = new LambdaQueryWrapper<>();
        if (status != null) {
            w.eq(Post::getStatus, status);
        }
        if (StringUtils.hasText(keyword)) {
            w.and(x -> x.like(Post::getTitle, keyword).or().like(Post::getAddress, keyword));
        }
        w.orderByDesc(Post::getCreateTime);
        Page<Post> p = postMapper.selectPage(new Page<>(pageNum, pageSize), w);
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(),
                postService.assembleForExternal(p.getRecords(), null));
    }

    /**
     * 帖子详情（任意状态）
     */
    public PostVO postDetail(Long postId) {
        return postService.adminDetail(postId);
    }

    /**
     * 审核通过：待审核 → 招募中
     */
    @Transactional
    public void approvePost(Long postId, Long adminId) {
        Post post = postService.requirePost(postId);
        if (post.getStatus() != PostStatus.PENDING) {
            throw new BizException("仅待审核的帖子可以审核通过");
        }
        post.setStatus(PostStatus.ACTIVE);
        post.setRejectReason(null);
        postMapper.updateById(post);
        logService.record(adminId, AdminAction.POST_APPROVE, AdminAction.TARGET_POST, postId,
                "审核通过：" + post.getTitle());
    }

    /**
     * 审核驳回：待审核 → 已驳回（附原因）
     */
    @Transactional
    public void rejectPost(Long postId, Long adminId, String reason) {
        Post post = postService.requirePost(postId);
        if (post.getStatus() != PostStatus.PENDING) {
            throw new BizException("仅待审核的帖子可以驳回");
        }
        post.setStatus(PostStatus.REJECTED);
        post.setRejectReason(reason);
        postMapper.updateById(post);
        logService.record(adminId, AdminAction.POST_REJECT, AdminAction.TARGET_POST, postId,
                "驳回：" + reason);
    }

    /**
     * 运营下架：招募中/待审核 → 已下架
     */
    @Transactional
    public void offlinePost(Long postId, Long adminId, String reason) {
        Post post = postService.requirePost(postId);
        if (post.getStatus() != PostStatus.ACTIVE && post.getStatus() != PostStatus.PENDING) {
            throw new BizException("当前状态不可下架");
        }
        post.setStatus(PostStatus.OFFLINE);
        post.setRejectReason(reason);
        postMapper.updateById(post);
        logService.record(adminId, AdminAction.POST_OFFLINE, AdminAction.TARGET_POST, postId,
                "下架：" + reason);
    }

    // ==================== 用户管理 ====================

    /**
     * 用户列表（可按手机号/昵称关键词、状态筛选）
     */
    public PageResult<UserVO> pageUsers(String keyword, Integer status, int pageNum, int pageSize) {
        LambdaQueryWrapper<User> w = new LambdaQueryWrapper<>();
        if (StringUtils.hasText(keyword)) {
            w.and(x -> x.like(User::getPhone, keyword).or().like(User::getNickname, keyword));
        }
        if (status != null) {
            w.eq(User::getStatus, status);
        }
        w.orderByDesc(User::getCreateTime);
        Page<User> p = userMapper.selectPage(new Page<>(pageNum, pageSize), w);
        List<UserVO> records = p.getRecords().stream().map(user -> {
            UserVO vo = UserVO.of(user);
            vo.setTags(null);
            return vo;
        }).toList();
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(), records);
    }

    /**
     * 封禁用户：账号不可登录，其招募中帖子同步下架
     */
    @Transactional
    public void banUser(Long userId, Long adminId, String reason) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BizException("用户不存在");
        }
        if (UserStatus.BANNED == user.getStatus()) {
            throw new BizException("该用户已被封禁");
        }
        user.setStatus(UserStatus.BANNED);
        userMapper.updateById(user);
        // 同步下架其招募中帖子
        int offlined = 0;
        List<Post> activePosts = postMapper.selectList(new LambdaQueryWrapper<Post>()
                .eq(Post::getUserId, userId)
                .eq(Post::getStatus, PostStatus.ACTIVE));
        for (Post post : activePosts) {
            post.setStatus(PostStatus.OFFLINE);
            post.setRejectReason("账号封禁，帖子同步下架");
            postMapper.updateById(post);
            offlined++;
        }
        String reasonText = StringUtils.hasText(reason) ? reason : "违规行为";
        logService.record(adminId, AdminAction.USER_BAN, AdminAction.TARGET_USER, userId,
                "封禁用户" + user.getNickname() + "，同步下架帖子 " + offlined + " 条，原因：" + reasonText);
    }

    /**
     * 解除封禁
     */
    @Transactional
    public void unbanUser(Long userId, Long adminId) {
        User user = userMapper.selectById(userId);
        if (user == null) {
            throw new BizException("用户不存在");
        }
        if (UserStatus.NORMAL == user.getStatus()) {
            throw new BizException("该用户未被封禁");
        }
        user.setStatus(UserStatus.NORMAL);
        userMapper.updateById(user);
        logService.record(adminId, AdminAction.USER_UNBAN, AdminAction.TARGET_USER, userId,
                "解除封禁：" + user.getNickname());
    }

    // ==================== 举报处理 ====================

    /**
     * 举报列表（含举报人与目标摘要）
     */
    public PageResult<ReportVO> pageReports(Integer status, Integer type, int pageNum, int pageSize) {
        LambdaQueryWrapper<Report> w = new LambdaQueryWrapper<>();
        if (status != null) {
            w.eq(Report::getStatus, status);
        }
        if (type != null) {
            w.eq(Report::getType, type);
        }
        w.orderByAsc(Report::getStatus).orderByDesc(Report::getCreateTime);
        Page<Report> p = reportMapper.selectPage(new Page<>(pageNum, pageSize), w);
        List<ReportVO> records = new ArrayList<>();
        for (Report report : p.getRecords()) {
            ReportVO vo = ReportVO.of(report);
            User reporter = userMapper.selectById(report.getReporterId());
            vo.setReporterNickname(reporter == null ? "已注销" : reporter.getNickname());
            vo.setTargetSummary(resolveTargetSummary(report));
            records.add(vo);
        }
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(), records);
    }

    private String resolveTargetSummary(Report report) {
        if (report.getType() == 1) {
            Post post = postMapper.selectById(report.getTargetId());
            return post == null ? "帖子已删除" : post.getTitle();
        }
        if (report.getType() == 2) {
            User user = userMapper.selectById(report.getTargetId());
            return user == null ? "用户已注销" : user.getNickname() + "（" + user.getPhone() + "）";
        }
        return "—";
    }

    /**
     * 处理举报（帖子举报可联动下架）
     */
    @Transactional
    public void handleReport(Long reportId, Long adminId, String result) {
        Report report = requirePendingReport(reportId);
        report.setStatus(ReportStatus.HANDLED);
        report.setHandleResult(result);
        report.setHandlerId(adminId);
        report.setHandleTime(LocalDateTime.now());
        reportMapper.updateById(report);
        logService.record(adminId, AdminAction.REPORT_HANDLE, AdminAction.TARGET_REPORT, reportId,
                "处理结果：" + result);
    }

    /**
     * 忽略举报
     */
    @Transactional
    public void ignoreReport(Long reportId, Long adminId, String reason) {
        Report report = requirePendingReport(reportId);
        report.setStatus(ReportStatus.IGNORED);
        report.setHandleResult(reason);
        report.setHandlerId(adminId);
        report.setHandleTime(LocalDateTime.now());
        reportMapper.updateById(report);
        logService.record(adminId, AdminAction.REPORT_IGNORE, AdminAction.TARGET_REPORT, reportId,
                "忽略原因：" + reason);
    }

    private Report requirePendingReport(Long reportId) {
        Report report = reportMapper.selectById(reportId);
        if (report == null) {
            throw new BizException("举报不存在");
        }
        if (report.getStatus() != ReportStatus.PENDING) {
            throw new BizException("该举报已处理");
        }
        return report;
    }

    // ==================== 数据统计 ====================

    /**
     * 统计概览（Redis 缓存 60s，Redis 不可用时降级直查）
     */
    public StatsVO stats(int trendDays) {
        String cached = null;
        try {
            cached = redisTemplate.opsForValue().get(STATS_CACHE_KEY);
        } catch (Exception e) {
            log.debug("统计缓存读取失败，降级直查: {}", e.getMessage());
        }
        if (cached != null && !cached.isBlank()) {
            try {
                return objectMapper.readValue(cached, StatsVO.class);
            } catch (Exception e) {
                log.debug("统计缓存解析失败，重新计算: {}", e.getMessage());
            }
        }
        StatsVO stats = computeStats(trendDays);
        try {
            redisTemplate.opsForValue().set(STATS_CACHE_KEY,
                    objectMapper.writeValueAsString(stats), STATS_CACHE_TTL);
        } catch (Exception e) {
            log.debug("统计缓存写入失败，忽略: {}", e.getMessage());
        }
        return stats;
    }

    private StatsVO computeStats(int trendDays) {
        StatsVO vo = new StatsVO();
        vo.setPostTotal(postMapper.selectCount(null));
        vo.setPostPending(postMapper.selectCount(
                new LambdaQueryWrapper<Post>().eq(Post::getStatus, PostStatus.PENDING)));
        vo.setPostActive(postMapper.selectCount(
                new LambdaQueryWrapper<Post>().eq(Post::getStatus, PostStatus.ACTIVE)));
        vo.setUserTotal(userMapper.selectCount(null));
        vo.setUserBanned(userMapper.selectCount(
                new LambdaQueryWrapper<User>().eq(User::getStatus, UserStatus.BANNED)));
        vo.setReportPending(reportMapper.selectCount(
                new LambdaQueryWrapper<Report>().eq(Report::getStatus, ReportStatus.PENDING)));
        vo.setTodayNewPosts(postMapper.selectCount(new LambdaQueryWrapper<Post>()
                .ge(Post::getCreateTime, LocalDate.now().atStartOfDay())));
        vo.setTodayNewUsers(userMapper.selectCount(new LambdaQueryWrapper<User>()
                .ge(User::getCreateTime, LocalDate.now().atStartOfDay())));
        vo.setMatchWeights(matchService.loadWeights());
        vo.setTrend(postTrend(trendDays));
        vo.setTopPosts(postService.topPosts(5));
        return vo;
    }

    /**
     * 近 N 日发帖趋势（缺数日期补 0）
     */
    private List<TrendVO> postTrend(int days) {
        days = Math.min(30, Math.max(1, days));
        LocalDate start = LocalDate.now().minusDays(days - 1L);
        List<Post> posts = postMapper.selectList(new LambdaQueryWrapper<Post>()
                .ge(Post::getCreateTime, start.atStartOfDay()));
        Map<String, Long> counts = new HashMap<>();
        for (Post post : posts) {
            String day = post.getCreateTime().toLocalDate().toString();
            counts.merge(day, 1L, Long::sum);
        }
        List<TrendVO> trend = new ArrayList<>();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("MM-dd");
        for (int i = 0; i < days; i++) {
            LocalDate date = start.plusDays(i);
            trend.add(new TrendVO(date.format(fmt), counts.getOrDefault(date.toString(), 0L)));
        }
        return trend;
    }

    /**
     * 管理员信息
     */
    public Map<String, Object> adminInfo(Long adminId) {
        Admin admin = adminMapper.selectById(adminId);
        if (admin == null) {
            throw new BizException("管理员不存在");
        }
        Map<String, Object> info = new HashMap<>();
        info.put("id", admin.getId());
        info.put("username", admin.getUsername());
        info.put("nickname", admin.getNickname());
        return info;
    }
}
