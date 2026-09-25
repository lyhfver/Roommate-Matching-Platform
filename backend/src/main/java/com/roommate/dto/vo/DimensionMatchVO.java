package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 单维度匹配得分
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DimensionMatchVO {

    private String dimension;
    /** 维度显示名 */
    private String dimensionName;
    /** 得分 0-100 */
    private Integer score;
    /** MATCH 匹配 / PARTIAL 部分 / MISMATCH 不匹配 / UNSET 未设置 */
    private String status;
    /** 发帖人该维度标签 */
    private String posterTag;
    /** 找房人该维度标签 */
    private String viewerTag;
    /** 权重 */
    private Integer weight;
}
