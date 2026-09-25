package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 用户公开信息（用于新会话占位等场景，不含手机号等敏感字段）
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserBriefVO {

    private Long id;
    private String nickname;
    private String avatar;
    private Integer gender;
    private Integer realNameVerified;
    private String bio;
}
