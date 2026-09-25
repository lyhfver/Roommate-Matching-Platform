package com.roommate.common.constant;

/**
 * 帖子状态
 */
public final class PostStatus {

    private PostStatus() {
    }

    /** 待审核 */
    public static final int PENDING = 0;
    /** 招募中（已审核通过，公开展示） */
    public static final int ACTIVE = 1;
    /** 已驳回 */
    public static final int REJECTED = 2;
    /** 已下架 */
    public static final int OFFLINE = 3;
    /** 已过期 */
    public static final int EXPIRED = 4;

    public static String nameOf(int status) {
        return switch (status) {
            case PENDING -> "待审核";
            case ACTIVE -> "招募中";
            case REJECTED -> "已驳回";
            case OFFLINE -> "已下架";
            case EXPIRED -> "已过期";
            default -> "未知";
        };
    }
}
