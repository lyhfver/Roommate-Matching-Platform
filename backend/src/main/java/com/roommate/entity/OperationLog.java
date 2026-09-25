package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 操作日志
 */
@Data
@TableName("operation_log")
public class OperationLog {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long adminId;

    /** POST_APPROVE/POST_REJECT/POST_OFFLINE/USER_BAN/USER_UNBAN/REPORT_HANDLE/REPORT_IGNORE */
    private String action;

    /** POST/USER/REPORT */
    private String targetType;

    private Long targetId;

    private String detail;

    private LocalDateTime createTime;
}
