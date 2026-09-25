package com.roommate.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * 实名认证请求
 */
@Data
public class RealNameRequest {

    @NotBlank(message = "姓名不能为空")
    @Size(min = 2, max = 30, message = "姓名长度不正确")
    private String realName;

    @NotBlank(message = "身份证号不能为空")
    @Pattern(regexp = "^\\d{17}[0-9Xx]$", message = "身份证号格式不正确")
    private String idCard;
}
