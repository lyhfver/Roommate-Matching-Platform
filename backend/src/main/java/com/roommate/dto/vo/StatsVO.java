package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

/**
 * 后台统计概览
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StatsVO {

    private long postTotal;
    private long postPending;
    private long postActive;
    private long userTotal;
    private long userBanned;
    private long reportPending;
    private long todayNewPosts;
    private long todayNewUsers;
    /** 匹配维度权重（来自系统配置） */
    private Map<String, Integer> matchWeights;
    /** 近 N 日发布趋势 */
    private List<TrendVO> trend;
    /** 活跃帖子 Top */
    private List<PostVO> topPosts;
}
