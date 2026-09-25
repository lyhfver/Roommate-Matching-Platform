package com.roommate.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * 驳回/下架原因请求
 */
@Data
public class ReasonRequest {

    @NotBlank(message = "原因不能为空")
    @Size(max = 200, message = "原因最长 200 字")
    private String reason;
}
