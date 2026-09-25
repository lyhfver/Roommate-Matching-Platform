package com.roommate.common.constant;

/**
 * 举报处理状态
 */
public final class ReportStatus {

    private ReportStatus() {
    }

    /** 待处理 */
    public static final int PENDING = 0;
    /** 已处理 */
    public static final int HANDLED = 1;
    /** 已忽略 */
    public static final int IGNORED = 2;
}
