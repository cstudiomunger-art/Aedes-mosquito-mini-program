package com.yw.aedes.utils;

import com.qcloud.cos.COSClient;
import com.qcloud.cos.ClientConfig;
import com.qcloud.cos.auth.BasicCOSCredentials;
import com.qcloud.cos.auth.COSCredentials;
import com.qcloud.cos.http.HttpProtocol;
import com.qcloud.cos.model.GeneratePresignedUrlRequest;
import com.qcloud.cos.region.Region;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.net.URL;
import java.util.Date;

/**
 * Tencent Cloud COS Utility
 *
 * @author yw
 */
@Slf4j
@Component
@Data
public class CosUtil {

    @Value("${tencent.cos.region:ap-guangzhou}")
    private String region;

    @Value("${tencent.cos.bucket:}")
    private String bucket;

    @Value("${tencent.cos.secret-id:}")
    private String secretId;

    @Value("${tencent.cos.secret-key:}")
    private String secretKey;

    @Value("${tencent.cos.duration-seconds:3600}")
    private Long durationSeconds;

    /**
     * Generate presigned URL for upload
     */
    public URL generatePresignedUrl(String key) {
        try {
            COSCredentials cred = new BasicCOSCredentials(secretId, secretKey);
            Region regionObj = new Region(region);
            ClientConfig clientConfig = new ClientConfig(regionObj);
            clientConfig.setHttpProtocol(HttpProtocol.https);

            COSClient cosClient = new COSClient(cred, clientConfig);

            GeneratePresignedUrlRequest req = new GeneratePresignedUrlRequest(bucket, key);
            req.setExpiration(new Date(System.currentTimeMillis() + durationSeconds * 1000));

            URL url = cosClient.generatePresignedUrl(req);
            cosClient.shutdown();
            return url;
        } catch (Exception e) {
            log.error("Failed to generate presigned URL", e);
            throw new RuntimeException("Failed to generate presigned URL", e);
        }
    }
}

