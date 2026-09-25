package com.roommate.matching;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roommate.dto.vo.MatchVO;
import com.roommate.entity.Config;
import com.roommate.entity.TagDict;
import com.roommate.entity.UserTag;
import com.roommate.mapper.ConfigMapper;
import com.roommate.mapper.TagDictMapper;
import com.roommate.mapper.UserTagMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 匹配服务：加载双方标签 → 规则引擎计算 → Redis 缓存结果
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class MatchService {

    private static final String CACHE_PREFIX = "match:";
    private static final Duration CACHE_TTL = Duration.ofMinutes(5);
    private static final String WEIGHTS_KEY = "match.weights";

    private final UserTagMapper userTagMapper;
    private final TagDictMapper tagDictMapper;
    private final ConfigMapper configMapper;
    private final MatchEngine matchEngine;
    private final StringRedisTemplate redisTemplate;
    private final ObjectMapper objectMapper;

    /**
     * 计算找房人(visitorId)与发帖人(posterId)的匹配度，优先读缓存；
     * visitorId 为 null（未登录）或双方为同一人时返回 null
     */
    public MatchVO getMatch(Long visitorId, Long posterId, Integer genderRequirement, Integer visitorGender) {
        if (visitorId == null || visitorId.equals(posterId)) {
            return null;
        }
        String key = CACHE_PREFIX + visitorId + ":" + posterId;
        MatchVO cached = readCache(key);
        if (cached != null) {
            return cached;
        }
        Map<String, TagDict> posterTags = loadTags(posterId);
        Map<String, TagDict> viewerTags = loadTags(visitorId);
        MatchVO result = matchEngine.compute(posterTags, viewerTags, loadWeights(),
                genderRequirement, visitorGender);
        writeCache(key, result);
        return result;
    }

    /**
     * 清除某用户相关的全部匹配缓存（标签变更后调用，保证匹配度即时按最新标签计算）：
     * 既包括他作为找房人（match:{uid}:*），也包括他作为发帖人（match:*:{uid}）的缓存。
     * Redis 不可用时静默降级（5 分钟 TTL 兜底）。
     */
    public void evictUserCache(Long userId) {
        try {
            Set<String> keys1 = redisTemplate.keys(CACHE_PREFIX + userId + ":*");
            Set<String> keys2 = redisTemplate.keys(CACHE_PREFIX + "*:" + userId);
            Set<String> toDelete = new HashSet<>();
            if (keys1 != null) {
                toDelete.addAll(keys1);
            }
            if (keys2 != null) {
                toDelete.addAll(keys2);
            }
            if (!toDelete.isEmpty()) {
                redisTemplate.delete(toDelete);
                log.info("标签变更，已清除用户 {} 的匹配缓存 {} 条", userId, toDelete.size());
            }
        } catch (Exception e) {
            log.debug("清除匹配缓存失败，忽略（TTL 兜底）: {}", e.getMessage());
        }
    }

    /**
     * 加载指定用户的标签（按维度分组）
     */
    public Map<String, TagDict> loadTags(Long userId) {        List<Long> tagIds = userTagMapper.selectList(
                        new LambdaQueryWrapper<UserTag>().eq(UserTag::getUserId, userId))
                .stream().map(UserTag::getTagId).toList();
        if (tagIds.isEmpty()) {
            return new HashMap<>();
        }
        return tagDictMapper.selectBatchIds(tagIds).stream()
                .collect(Collectors.toMap(TagDict::getDimension, Function.identity(), (a, b) -> a));
    }

    /**
     * 从系统配置读取匹配权重，配置缺失时使用默认值
     */
    public Map<String, Integer> loadWeights() {
        try {
            Config config = configMapper.selectOne(
                    new LambdaQueryWrapper<Config>().eq(Config::getConfigKey, WEIGHTS_KEY));
            if (config != null) {
                Map<String, Integer> weights = objectMapper.readValue(
                        config.getConfigValue(), new com.fasterxml.jackson.core.type.TypeReference<>() {
                        });
                if (weights != null && !weights.isEmpty()) {
                    return weights;
                }
            }
        } catch (Exception e) {
            log.warn("读取匹配权重配置失败，使用默认权重: {}", e.getMessage());
        }
        return MatchWeights.DEFAULTS;
    }

    private MatchVO readCache(String key) {
        try {
            String json = redisTemplate.opsForValue().get(key);
            return json == null ? null : objectMapper.readValue(json, MatchVO.class);
        } catch (Exception e) {
            log.debug("匹配缓存读取失败，降级直查: {}", e.getMessage());
            return null;
        }
    }

    private void writeCache(String key, MatchVO value) {
        try {
            redisTemplate.opsForValue().set(key, objectMapper.writeValueAsString(value), CACHE_TTL);
        } catch (Exception e) {
            log.debug("匹配缓存写入失败，忽略: {}", e.getMessage());
        }
    }
}
