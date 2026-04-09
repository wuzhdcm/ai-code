package com.wzh.aicodemother.exception;

import lombok.Getter;

/**
 * @Author wzh
 * @Date 2026/3/19 16:44
 */
@Getter
public class BusinessException extends RuntimeException{

    /**
     * 错误码
     */
    public final int code;

    public BusinessException(int code, String message){
        super(message);
        this.code=code;
    }

    public BusinessException(ErrorCode errorCode){
        super(errorCode.getMessage());
        this.code=errorCode.getCode();
    }

    public BusinessException(ErrorCode errorCode, String message){
        super(message);
        this.code=errorCode.getCode();
    }
}
