package com.yw.aedes.enums;

/**
 * User Role Enum
 * 
 * @author yw
 */
public enum UserRoleEnum {
    USER("USER", "User"),
    CLEANER("CLEANER", "Cleaner"),
    ADMIN("ADMIN", "Admin");

    private final String code;
    private final String description;

    UserRoleEnum(String code, String description) {
        this.code = code;
        this.description = description;
    }

    public String getCode() {
        return code;
    }

    public String getDescription() {
        return description;
    }

    public static UserRoleEnum fromCode(String code) {
        for (UserRoleEnum role : values()) {
            if (role.code.equals(code)) {
                return role;
            }
        }
        throw new IllegalArgumentException("Unknown role code: " + code);
    }
}

