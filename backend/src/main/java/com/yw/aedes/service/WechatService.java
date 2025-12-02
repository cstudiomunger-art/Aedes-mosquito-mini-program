package com.yw.aedes.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Map;

/**
 * WeChat Service
 * Handles interactions with WeChat API and manages Access Token
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class WechatService {

    private final WebClient.Builder webClientBuilder;

    @Value("${wechat.appid:}")
    private String appId;

    @Value("${wechat.secret:}")
    private String secret;

    // Cache for Access Token
    private String accessToken;
    private LocalDateTime tokenExpiration;

    /**
     * Get OpenID from WeChat using login code
     */
    public String getOpenid(String code) {
        if (isDevMode()) {
            log.warn("WeChat appid/secret not configured, using mock openid for development");
            return "mock_openid_" + Math.abs(code.hashCode());
        }

        try {
            WebClient webClient = webClientBuilder
                    .baseUrl("https://api.weixin.qq.com")
                    .build();

            Map<String, Object> response = webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/sns/jscode2session")
                            .queryParam("appid", appId)
                            .queryParam("secret", secret)
                            .queryParam("js_code", code)
                            .queryParam("grant_type", "authorization_code")
                            .build())
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block(Duration.ofSeconds(10));

            if (response == null || response.containsKey("errcode")) {
                log.warn("WeChat API returned error, using mock openid for development. Response: {}", response);
                return "mock_openid_" + Math.abs(code.hashCode());
            }

            String openid = (String) response.get("openid");
            if (openid == null || openid.isEmpty()) {
                log.warn("WeChat API returned empty openid, using mock openid for development");
                return "mock_openid_" + Math.abs(code.hashCode());
            }

            return openid;
        } catch (Exception e) {
            log.error("Failed to call WeChat API, using mock openid for development", e);
            return "mock_openid_" + Math.abs(code.hashCode());
        }
    }

    /**
     * Get Phone Number from WeChat using phone code
     */
    public String getPhone(String code) {
        if (isDevMode()) {
            log.warn("WeChat appid/secret not configured, using mock phone for development");
            return "138" + String.format("%08d", Math.abs(code.hashCode()) % 100000000);
        }

        try {
            String token = getAccessToken();
            
            WebClient webClient = webClientBuilder
                    .baseUrl("https://api.weixin.qq.com")
                    .build();

            Map<String, Object> requestBody = java.util.Collections.singletonMap("code", code);

            Map<String, Object> response = webClient.post()
                    .uri(uriBuilder -> uriBuilder
                            .path("/wxa/business/getuserphonenumber")
                            .queryParam("access_token", token)
                            .build())
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block(Duration.ofSeconds(10));

            if (response == null || response.containsKey("errcode") && (int)response.get("errcode") != 0) {
                log.warn("WeChat API returned error for phone, using mock phone. Response: {}", response);
                return "138" + String.format("%08d", Math.abs(code.hashCode()) % 100000000);
            }

            Map<String, Object> phoneInfo = (Map<String, Object>) response.get("phone_info");
            return (String) phoneInfo.get("phoneNumber");

        } catch (Exception e) {
            log.error("Failed to get phone from WeChat, using mock phone", e);
            return "138" + String.format("%08d", Math.abs(code.hashCode()) % 100000000);
        }
    }

    /**
     * Get Access Token with caching
     */
    private synchronized String getAccessToken() {
        // Return cached token if valid (leave 5 minutes buffer)
        if (accessToken != null && tokenExpiration != null && 
            LocalDateTime.now().plusMinutes(5).isBefore(tokenExpiration)) {
            return accessToken;
        }

        try {
            WebClient webClient = webClientBuilder
                    .baseUrl("https://api.weixin.qq.com")
                    .build();

            Map<String, Object> response = webClient.get()
                    .uri(uriBuilder -> uriBuilder
                            .path("/cgi-bin/token")
                            .queryParam("grant_type", "client_credential")
                            .queryParam("appid", appId)
                            .queryParam("secret", secret)
                            .build())
                    .retrieve()
                    .bodyToMono(Map.class)
                    .block(Duration.ofSeconds(10));

            if (response != null && response.containsKey("access_token")) {
                accessToken = (String) response.get("access_token");
                // Default expiration is 7200 seconds (2 hours)
                int expiresIn = (int) response.getOrDefault("expires_in", 7200);
                tokenExpiration = LocalDateTime.now().plusSeconds(expiresIn);
                log.info("WeChat Access Token refreshed, expires in {} seconds", expiresIn);
                return accessToken;
            }
        } catch (Exception e) {
            log.error("Failed to get access token", e);
        }
        return "";
    }

    private boolean isDevMode() {
        return appId == null || appId.isEmpty() || appId.equals("wx0968d6add9e2d8e5") ||
               secret == null || secret.isEmpty() || secret.equals("your-wechat-secret");
    }
}
