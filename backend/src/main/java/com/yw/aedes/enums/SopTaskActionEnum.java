package com.yw.aedes.enums;

/**
 * SOP Task Action Enum
 * 
 * @author yw
 */
public enum SopTaskActionEnum {
    CHECK_IN("CHECK_IN", "Check In"),
    AR_PHOTO("AR_PHOTO", "AR Photo");

    private final String code;
    private final String description;

    SopTaskActionEnum(String code, String description) {
        this.code = code;
        this.description = description;
    }

    public String getCode() {
        return code;
    }

    public String getDescription() {
        return description;
    }

    public static SopTaskActionEnum fromCode(String code) {
        for (SopTaskActionEnum action : values()) {
            if (action.code.equals(code)) {
                return action;
            }
        }
        throw new IllegalArgumentException("Unknown action code: " + code);
    }
}

