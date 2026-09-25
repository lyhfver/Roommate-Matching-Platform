package com.roommate.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * 更新个人资料请求
 */
@Data
public class UpdateProfileRequest {

    @NotBlank(message = "昵称不能为空")
    @Size(min = 2, max = 20, message = "昵称长度需为 2-20 个字符")
    private String nickname;

    private String avatar;

    /** 0保密 1男 2女 */
    private Integer gender;

    @Size(max = 200, message = "个人简介最长 200 字")
    private String bio;
}
