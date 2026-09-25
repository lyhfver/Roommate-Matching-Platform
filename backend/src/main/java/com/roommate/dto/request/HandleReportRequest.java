package com.roommate.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * 举报处理结果请求
 */
@Data
public class HandleReportRequest {

    @NotBlank(message = "处理结果不能为空")
    @Size(max = 200, message = "处理结果最长 200 字")
    private String result;
}
