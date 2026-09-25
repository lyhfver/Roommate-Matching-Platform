package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 地区树节点（省 → 市 → 区）
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegionVO {

    private Long id;
    private String name;
    private List<RegionVO> children;
}
