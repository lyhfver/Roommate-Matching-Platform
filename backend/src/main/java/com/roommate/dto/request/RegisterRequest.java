package com.roommate.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * 用户注册请求
 */
@Data
public class RegisterRequest {

    @NotBlank(message = "手机号不能为空")
    @Pattern(regexp = "^1[3-9]\\d{9}$", message = "手机号格式不正确")
    private String phone;

    @NotBlank(message = "密码不能为空")
    @Size(min = 6, max = 20, message = "密码长度需为 6-20 位")
    private String password;

    @NotBlank(message = "昵称不能为空")
    @Size(min = 2, max = 20, message = "昵称长度需为 2-20 个字符")
    private String nickname;

    /** 0保密 1男 2女 */
    private Integer gender;

    @NotBlank(message = "密保问题不能为空")
    private String securityQuestion;

    @NotBlank(message = "密保答案不能为空")
    @Size(max = 50, message = "密保答案过长")
    private String securityAnswer;
}
