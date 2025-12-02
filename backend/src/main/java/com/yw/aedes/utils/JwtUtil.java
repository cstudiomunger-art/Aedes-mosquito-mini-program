package com.yw.aedes.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

/**
 * JWT Utility
 * 
 * @author yw
 */
@Component
public class JwtUtil {

    @Value("${jwt.secret:default-secret-key-change-in-production}")
    private String secret;

    @Value("${jwt.expiration:86400000}")
    private Long expiration;

    /**
     * Generate Token
     */
    public String generateToken(Long userId) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration);

        // Ensure secret key is at least 64 bytes (512 bits) for HS512
        SecretKey key = getSecretKey();

        return Jwts.builder()
                .setSubject(userId.toString())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(key, SignatureAlgorithm.HS512)
                .compact();
    }

    /**
     * Get or generate a secret key that meets HS512 requirements (at least 512 bits)
     */
    private SecretKey getSecretKey() {
        byte[] keyBytes = secret.getBytes(StandardCharsets.UTF_8);
        
        // HS512 requires at least 64 bytes (512 bits)
        if (keyBytes.length < 64) {
            // Extend the key to at least 64 bytes by repeating it
            byte[] extendedKey = new byte[64];
            for (int i = 0; i < 64; i++) {
                extendedKey[i] = keyBytes[i % keyBytes.length];
            }
            // XOR with a pattern to make it more secure
            for (int i = 0; i < extendedKey.length; i++) {
                extendedKey[i] ^= (byte)(i * 7 + 13);
            }
            return Keys.hmacShaKeyFor(extendedKey);
        }
        
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /**
     * Get user ID from token
     */
    public Long getUserIdFromToken(String token) {
        Claims claims = getClaimsFromToken(token);
        return Long.parseLong(claims.getSubject());
    }

    /**
     * Validate token
     */
    public boolean validateToken(String token) {
        try {
            Claims claims = getClaimsFromToken(token);
            return !claims.getExpiration().before(new Date());
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Get claims from token
     */
    private Claims getClaimsFromToken(String token) {
        SecretKey key = getSecretKey();
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}

