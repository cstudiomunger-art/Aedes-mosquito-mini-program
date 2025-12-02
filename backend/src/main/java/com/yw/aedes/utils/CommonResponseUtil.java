package com.yw.aedes.utils;

import lombok.Data;

/**
 * Common Response Utility
 * 
 * @author yw
 */
public class CommonResponseUtil {

    /**
     * Success response
     */
    public static <T> CommonResponse<T> success(T data) {
        return new CommonResponse<>(0, "success", data);
    }

    /**
     * Success response (no data)
     */
    public static <T> CommonResponse<T> success() {
        return new CommonResponse<>(0, "success", null);
    }

    /**
     * Error response
     */
    public static <T> CommonResponse<T> error(Integer code, String message) {
        return new CommonResponse<>(code, message, null);
    }

    /**
     * Common response structure
     */
    @Data
    public static class CommonResponse<T> {
        private Integer code;
        private String message;
        private T data;

        public CommonResponse(Integer code, String message, T data) {
            this.code = code;
            this.message = message;
            this.data = data;
        }
    }
}
