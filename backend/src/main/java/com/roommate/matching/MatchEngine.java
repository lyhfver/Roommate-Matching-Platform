package com.roommate.matching;

import com.roommate.common.constant.TagDimension;
import com.roommate.dto.vo.DimensionMatchVO;
import com.roommate.dto.vo.MatchVO;
import com.roommate.entity.TagDict;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 生活方式匹配引擎（规则引擎实现）
 *
 * <p>匹配逻辑：
 * <ol>
 *   <li>性别要求为硬性条件，冲突时单独标记，不参与打分；</li>
 *   <li>五个生活方式维度（作息/卫生/吸烟/社交/宠物）按兼容矩阵打分，得分 0~1；</li>
 *   <li>任一方未设置某维度标签时，该维度不参与计分（标记 UNSET）；</li>
 *   <li>总分 = Σ(维度分 × 权重) / Σ(权重) × 100，权重来自系统配置（默认 25/25/20/15/15）。</li>
 * </ol>
 *
 * <p>兼容矩阵为对称矩阵：同一维度下两个标签的匹配得分。
 * 预留扩展：未来可接入大模型对矩阵动态调整，或基于用户反馈学习权重。
 */
@Component
public class MatchEngine {

    /** 维度兼容矩阵：tagKey -> tagKey -> 得分(0~1) */
    private static final Map<String, Map<String, Double>> MATRIX = buildMatrix();

    /** 状态阈值 */
    private static final double MATCH_THRESHOLD = 0.85;
    private static final double PARTIAL_THRESHOLD = 0.4;

    /**
     * 计算匹配度
     *
     * @param posterTags       发帖人标签（按维度）
     * @param viewerTags       找房人标签（按维度）
     * @param weights          各维度权重
     * @param genderRequirement 帖子性别要求（0不限 1男 2女）
     * @param viewerGender     找房人性别（0保密 1男 2女）
     */
    public MatchVO compute(Map<String, TagDict> posterTags,
                           Map<String, TagDict> viewerTags,
                           Map<String, Integer> weights,
                           Integer genderRequirement,
                           Integer viewerGender) {
        List<DimensionMatchVO> dimensions = new ArrayList<>();
        int totalWeight = 0;
        double weightedScore = 0;

        for (String dimension : List.of(TagDimension.SLEEP, TagDimension.HYGIENE, TagDimension.SMOKING,
                TagDimension.SOCIAL, TagDimension.PET)) {
            int weight = weights.getOrDefault(dimension, 0);
            TagDict posterTag = posterTags.get(dimension);
            TagDict viewerTag = viewerTags.get(dimension);

            // 任一方未设置 → 不参与计分
            if (posterTag == null || viewerTag == null) {
                dimensions.add(new DimensionMatchVO(dimension, TagDimension.nameOf(dimension),
                        0, "UNSET", posterTag == null ? null : posterTag.getName(),
                        viewerTag == null ? null : viewerTag.getName(), weight));
                continue;
            }

            double score = score(posterTag.getTagKey(), viewerTag.getTagKey());
            weightedScore += score * weight;
            totalWeight += weight;
            dimensions.add(new DimensionMatchVO(dimension, TagDimension.nameOf(dimension),
                    (int) Math.round(score * 100), statusOf(score),
                    posterTag.getName(), viewerTag.getName(), weight));
        }

        int total = totalWeight == 0 ? 0 : (int) Math.round(weightedScore / totalWeight * 100);

        boolean genderConflict = genderRequirement != null && genderRequirement != 0
                && viewerGender != null && viewerGender != 0
                && !viewerGender.equals(genderRequirement);

        return new MatchVO(total, genderConflict, dimensions);
    }

    /** 查询两个标签的兼容得分 */
    public double score(String tagKeyA, String tagKeyB) {
        if (tagKeyA == null || tagKeyB == null) {
            return 0;
        }
        Map<String, Double> row = MATRIX.get(tagKeyA);
        if (row == null) {
            return 0;
        }
        Double s = row.get(tagKeyB);
        if (s != null) {
            return s;
        }
        // 对称矩阵兜底：查反方向
        Map<String, Double> reverse = MATRIX.get(tagKeyB);
        return reverse == null ? 0 : reverse.getOrDefault(tagKeyA, 0.0);
    }

    private static String statusOf(double score) {
        if (score >= MATCH_THRESHOLD) {
            return "MATCH";
        }
        if (score >= PARTIAL_THRESHOLD) {
            return "PARTIAL";
        }
        return "MISMATCH";
    }

    private static Map<String, Map<String, Double>> buildMatrix() {
        Map<String, Map<String, Double>> m = new HashMap<>();
        // 作息
        put(m, "early", "early", 1.0);
        put(m, "early", "flexible", 0.5);
        put(m, "early", "late", 0.1);
        put(m, "flexible", "flexible", 1.0);
        put(m, "flexible", "late", 0.6);
        put(m, "late", "late", 1.0);
        // 卫生
        put(m, "tidy", "tidy", 1.0);
        put(m, "tidy", "normal", 0.6);
        put(m, "tidy", "casual", 0.15);
        put(m, "normal", "normal", 1.0);
        put(m, "normal", "casual", 0.5);
        put(m, "casual", "casual", 1.0);
        // 吸烟
        put(m, "no", "no", 1.0);
        put(m, "no", "occasional", 0.5);
        put(m, "no", "yes", 0.1);
        put(m, "occasional", "occasional", 1.0);
        put(m, "occasional", "yes", 0.6);
        put(m, "yes", "yes", 1.0);
        // 社交
        put(m, "quiet", "quiet", 1.0);
        put(m, "quiet", "social", 0.7);
        put(m, "quiet", "lively", 0.2);
        put(m, "social", "social", 1.0);
        put(m, "social", "lively", 0.6);
        put(m, "lively", "lively", 1.0);
        // 宠物
        put(m, "none", "none", 1.0);
        put(m, "none", "cat", 0.5);
        put(m, "none", "dog", 0.4);
        put(m, "cat", "cat", 1.0);
        put(m, "cat", "dog", 0.4);
        put(m, "dog", "dog", 1.0);
        return Map.copyOf(m);
    }

    private static void put(Map<String, Map<String, Double>> m, String a, String b, double score) {
        m.computeIfAbsent(a, k -> new HashMap<>()).put(b, score);
        m.computeIfAbsent(b, k -> new HashMap<>()).put(a, score);
    }
}
