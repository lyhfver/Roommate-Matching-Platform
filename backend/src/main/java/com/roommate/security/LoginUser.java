package com.roommate.security;

import lombok.AllArgsConstructor;
import lombok.Data;

/**
 * 登录主体（用户或管理员）
 */
@Data
@AllArgsConstructor
public class LoginUser {

    private Long id;
    private String role;
    private String name;

    public static final String ROLE_USER = "USER";
    public static final String ROLE_ADMIN = "ADMIN";

    public boolean isAdmin() {
        return ROLE_ADMIN.equals(role);
    }
}
