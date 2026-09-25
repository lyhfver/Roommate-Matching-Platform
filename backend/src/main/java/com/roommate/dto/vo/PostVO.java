package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 帖子视图
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PostVO {

    private Long id;
    private String title;
    private String city;
    private String province;
    private String district;
    private String address;
    private String metroLine;
    private String houseType;
    private String roomDesc;
    private BigDecimal rent;
    private String depositType;
    private Integer genderRequirement;
    private String roommateExpectation;
    private String moveInTime;
    private String validUntil;
    private Integer status;
    private String statusName;
    private String rejectReason;
    private Integer viewCount;
    private Integer favoriteCount;
    private LocalDateTime createTime;
    private Boolean isOwner;
    private Boolean favorited;
    /** 封面图（第一张房源照片） */
    private String coverUrl;
    private List<String> roomImages;
    private List<String> contractImages;
    private PosterVO poster;
    /** 登录时计算的生活方式匹配度 */
    private MatchVO match;
}
