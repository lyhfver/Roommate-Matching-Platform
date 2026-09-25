package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 趋势点（按日统计）
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TrendVO {

    private String date;
    private long count;
}
