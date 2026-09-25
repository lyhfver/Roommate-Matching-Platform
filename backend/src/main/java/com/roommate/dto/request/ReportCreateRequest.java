package com.roommate.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * 提交举报/投诉/反馈请求
 */
@Data
public class ReportCreateRequest {

    /** 1帖子举报 2用户投诉 3意见建议 */
    @NotNull(message = "请选择举报类型")
    private Integer type;

    /** 帖子 ID 或用户 ID（意见建议填 0） */
    @NotNull(message = "目标不能为空")
    private Long targetId;

    @NotBlank(message = "请填写举报原因")
    @Size(max = 200, message = "举报原因最长 200 字")
    private String reason;

    @Size(max = 1000, message = "补充说明最长 1000 字")
    private String detail;
}
