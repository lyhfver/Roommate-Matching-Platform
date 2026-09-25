package com.roommate.dto.vo;

import com.roommate.entity.Report;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 举报视图（含举报人与目标摘要）
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReportVO {

    private Long id;
    private Integer type;
    private Long targetId;
    /** 目标摘要（帖子标题 / 用户昵称） */
    private String targetSummary;
    private String reporterNickname;
    private String reason;
    private String detail;
    private Integer status;
    private String handleResult;
    private LocalDateTime handleTime;
    private LocalDateTime createTime;

    public static ReportVO of(Report report) {
        return new ReportVO(report.getId(), report.getType(), report.getTargetId(), null, null,
                report.getReason(), report.getDetail(), report.getStatus(), report.getHandleResult(),
                report.getHandleTime(), report.getCreateTime());
    }
}
