package com.roommate.common;

/**
 * 业务状态码
 */
public final class ResultCode {

    private ResultCode() {
    }

    /** 成功 */
    public static final int SUCCESS = 200;
    /** 业务失败 */
    public static final int FAIL = 400;
    /** 未登录或登录已过期 */
    public static final int UNAUTHORIZED = 401;
    /** 无权限 */
    public static final int FORBIDDEN = 403;
    /** 资源不存在 */
    public static final int NOT_FOUND = 404;
    /** 参数校验失败 */
    public static final int BAD_REQUEST = 422;
    /** 服务器内部错误 */
    public static final int ERROR = 500;
}
