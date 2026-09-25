package com.roommate.common;

import lombok.Getter;

/**
 * 业务异常
 */
@Getter
public class BizException extends RuntimeException {

    private final int code;

    public BizException(String message) {
        this(ResultCode.FAIL, message);
    }

    public BizException(int code, String message) {
        super(message);
        this.code = code;
    }
}
