package com.yw.aedes.enums;

/**
 * Point Status Enum
 * 
 * @author yw
 */
public enum PointStatusEnum {
    /**
     * Pending
     */
    PENDING("PENDING", "Pending"),
    
    /**
     * Processing
     */
    PROCESSING("PROCESSING", "Processing"),
    
    /**
     * Completed
     */
    COMPLETED("COMPLETED", "Completed");

    private final String code;
    private final String description;

    PointStatusEnum(String code, String description) {
        this.code = code;
        this.description = description;
    }

    public String getCode() {
        return code;
    }

    public String getDescription() {
        return description;
    }

    /**
     * Get enum by code
     */
    public static PointStatusEnum fromCode(String code) {
        for (PointStatusEnum status : values()) {
            if (status.code.equals(code)) {
                return status;
            }
        }
        throw new IllegalArgumentException("Unknown status code: " + code);
    }
}
