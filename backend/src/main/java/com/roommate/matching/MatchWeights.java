package com.roommate.matching;

import java.util.Map;

/**
 * 匹配维度默认权重（可被系统配置覆盖，此处作为兜底）
 */
public final class MatchWeights {

    private MatchWeights() {
    }

    public static final Map<String, Integer> DEFAULTS = Map.of(
            "SLEEP", 25,
            "HYGIENE", 25,
            "SMOKING", 20,
            "SOCIAL", 15,
            "PET", 15);
}
