package com.roommate.dto.request;

import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

/**
 * 帖子列表查询参数
 */
@Data
public class PostQueryRequest {

    private Integer page = 1;
    private Integer size = 10;

    /** 关键词：标题/区域/地址 */
    private String keyword;
    private BigDecimal minRent;
    private BigDecimal maxRent;
    /** 省份（三级联动筛选） */
    private String province;
    private String city;
    private String district;
    private String metroLine;
    /** 性别要求：0不限 1仅限男 2仅限女 */
    private Integer genderReq;
    private String moveInTime;
    /** 生活方式标签 ID 列表（多标签 AND 组合） */
    private List<Long> tagIds;
    /** time 按发布时间 / match 按匹配度 */
    private String sort = "time";
}
