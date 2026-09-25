package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 生活方式匹配结果
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatchVO {

    /** 总分 0-100（忽略未设置维度） */
    private Integer total;
    /** 性别硬性要求是否冲突 */
    private Boolean genderConflict;
    /** 各维度得分 */
    private List<DimensionMatchVO> dimensions;
}
