package com.yw.aedes.dto.response;

import lombok.Builder;
import lombok.Data;

/**
 * COS STS Response DTO
 */
@Data
@Builder
public class CosStsResponse {
    private String tmpSecretId;
    private String tmpSecretKey;
    private String sessionToken;
    private Long expiredTime;
}

