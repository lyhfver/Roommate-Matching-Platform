package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 操作日志视图
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class LogVO {

    private Long id;
    private String adminName;
    private String action;
    private String targetType;
    private Long targetId;
    private String detail;
    private LocalDateTime createTime;
}
