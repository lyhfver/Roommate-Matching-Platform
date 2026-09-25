package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 按维度分组的标签
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DimensionGroupVO {

    private String dimension;
    private String dimensionName;
    private List<TagVO> tags;
}
