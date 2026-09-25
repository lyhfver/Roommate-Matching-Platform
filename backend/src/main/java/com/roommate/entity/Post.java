package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 合租招募帖子
 */
@Data
@TableName("post")
public class Post {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 发帖人 ID */
    private Long userId;

    private String title;

    private String city;

    /** 省份（如：北京市 / 广东省） */
    private String province;

    private String district;

    private String address;

    /** 附近地铁线路 */
    private String metroLine;

    /** 户型，如：两室一厅 */
    private String houseType;

    /** 出租房间描述 */
    private String roomDesc;

    /** 月租金 */
    private BigDecimal rent;

    /** 押金方式 */
    private String depositType;

    /** 性别要求：0不限 1仅限男 2仅限女 */
    private Integer genderRequirement;

    /** 室友期望描述 */
    private String roommateExpectation;

    /** 入住时间 */
    private String moveInTime;

    /** 有效期截止日 */
    private LocalDate validUntil;

    /** 状态：0待审核 1招募中 2已驳回 3已下架 4已过期 */
    private Integer status;

    /** 驳回/下架原因 */
    private String rejectReason;

    private Integer viewCount;

    private Integer favoriteCount;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;
}
