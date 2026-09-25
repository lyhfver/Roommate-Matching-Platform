package com.roommate.util;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.roommate.security.LoginUser;

/**
 * 当前登录态工具
 */
public final class SecurityUtil {

    private SecurityUtil() {
    }

    /**
     * 当前登录主体；未登录返回 null
     */
    public static LoginUser current() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof LoginUser loginUser) {
            return loginUser;
        }
        return null;
    }

    /**
     * 当前登录用户 ID；未登录返回 null
     */
    public static Long currentId() {
        LoginUser user = current();
        return user == null ? null : user.getId();
    }
}
