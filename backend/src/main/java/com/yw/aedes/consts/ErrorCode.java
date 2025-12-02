package com.yw.aedes.consts;

/**
 * Error Code Constants
 * 
 * @author yw
 */
public class ErrorCode {

    // Common business errors 400xx
    public static final int PARAM_VALIDATION_FAILED = 40001;

    // Authentication & Authorization 410xx
    public static final int TOKEN_INVALID = 41001;
    public static final int TOKEN_EXPIRED = 41002;
    public static final int WECHAT_LOGIN_FAILED = 41003;

    // Permission related 430xx
    public static final int UNAUTHORIZED = 43001;
    public static final int FORBIDDEN = 43003;

    // Resource not found 440xx
    public static final int USER_NOT_FOUND = 44001;
    public static final int POINT_NOT_FOUND = 44004;
    public static final int TASK_NOT_FOUND = 44005;
    
    // Business logic errors 450xx
    public static final int INVALID_STATUS = 45001;

    // Server internal error 500xx
    public static final int UNKNOWN_ERROR = 50000;
    public static final int DATABASE_ERROR = 50001;
}
