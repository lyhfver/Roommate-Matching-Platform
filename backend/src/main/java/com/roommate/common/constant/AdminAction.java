package com.roommate.common.constant;

/**
 * 操作日志动作
 */
public final class AdminAction {

    private AdminAction() {
    }

    public static final String POST_APPROVE = "POST_APPROVE";
    public static final String POST_REJECT = "POST_REJECT";
    public static final String POST_OFFLINE = "POST_OFFLINE";
    public static final String USER_BAN = "USER_BAN";
    public static final String USER_UNBAN = "USER_UNBAN";
    public static final String REPORT_HANDLE = "REPORT_HANDLE";
    public static final String REPORT_IGNORE = "REPORT_IGNORE";

    /** 目标类型 */
    public static final String TARGET_POST = "POST";
    public static final String TARGET_USER = "USER";
    public static final String TARGET_REPORT = "REPORT";
}
