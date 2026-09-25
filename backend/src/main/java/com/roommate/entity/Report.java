package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 举报/投诉/反馈
 */
@Data
@TableName("report")
public class Report {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 举报人 ID */
    private Long reporterId;

    /** 1帖子举报 2用户投诉 3意见建议 */
    private Integer type;

    /** 目标 ID（帖子或用户；意见建议为 0） */
    private Long targetId;

    private String reason;

    private String detail;

    /** 0待处理 1已处理 2已忽略 */
    private Integer status;

    private String handleResult;

    private Long handlerId;

    private LocalDateTime handleTime;

    private LocalDateTime createTime;
}
