package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.roommate.common.constant.TagDimension;
import com.roommate.dto.vo.DimensionGroupVO;
import com.roommate.dto.vo.TagVO;
import com.roommate.entity.TagDict;
import com.roommate.mapper.TagDictMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 标签服务
 */
@Service
@RequiredArgsConstructor
public class TagService {

    private final TagDictMapper tagDictMapper;

    /**
     * 标签字典（按维度分组，用于筛选与设置）
     */
    public List<DimensionGroupVO> listGrouped() {
        List<TagDict> tags = tagDictMapper.selectList(
                new LambdaQueryWrapper<TagDict>().orderByAsc(TagDict::getSortOrder));
        Map<String, List<TagVO>> grouped = tags.stream()
                .map(TagVO::of)
                .collect(Collectors.groupingBy(TagVO::getDimension));
        List<DimensionGroupVO> result = new ArrayList<>();
        for (String dimension : List.of(TagDimension.SLEEP, TagDimension.HYGIENE, TagDimension.SMOKING,
                TagDimension.SOCIAL, TagDimension.PET)) {
            List<TagVO> list = grouped.getOrDefault(dimension, List.of());
            list.sort(Comparator.comparing(TagVO::getName));
            result.add(new DimensionGroupVO(dimension, TagDimension.nameOf(dimension), list));
        }
        return result;
    }
}
