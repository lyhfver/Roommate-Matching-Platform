package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.roommate.dto.vo.RegionVO;
import com.roommate.entity.Region;
import com.roommate.mapper.RegionMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 地区服务：省市区三级树
 */
@Service
@RequiredArgsConstructor
public class RegionService {

    private final RegionMapper regionMapper;

    /**
     * 省市区三级树（数据量小，直接全量组装）
     */
    public List<RegionVO> tree() {
        List<Region> regions = regionMapper.selectList(
                new LambdaQueryWrapper<Region>().orderByAsc(Region::getSortOrder));
        if (regions.isEmpty()) {
            return List.of();
        }
        Map<Long, List<Region>> byParent = regions.stream()
                .collect(Collectors.groupingBy(Region::getParentId));

        List<RegionVO> result = new ArrayList<>();
        for (Region province : byParent.getOrDefault(0L, List.of()).stream()
                .sorted(Comparator.comparing(Region::getSortOrder)).toList()) {
            result.add(build(province, byParent));
        }
        return result;
    }

    private RegionVO build(Region node, Map<Long, List<Region>> byParent) {
        List<Region> children = byParent.getOrDefault(node.getId(), List.of());
        List<RegionVO> childVOs = new ArrayList<>();
        if (node.getLevel() == 1) {
            // 省级下：直辖市（省市同名）排最前，其余按名称
            List<Region> sorted = children.stream()
                    .sorted(Comparator
                            .comparing((Region r) -> r.getName().equals(node.getName()) ? 0 : 1)
                            .thenComparing(Region::getSortOrder))
                    .toList();
            for (Region child : sorted) {
                childVOs.add(build(child, byParent));
            }
        } else {
            for (Region child : children.stream()
                    .sorted(Comparator.comparing(Region::getSortOrder)).toList()) {
                childVOs.add(build(child, byParent));
            }
        }
        return new RegionVO(node.getId(), node.getName(), childVOs);
    }
}
