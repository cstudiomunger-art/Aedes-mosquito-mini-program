package com.yw.aedes.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Web MVC Configuration
 * 
 * @author yw
 */
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {
    // Web MVC configuration
    // Note: API path prefix is already defined in Controller using @RequestMapping("/api/v1")
}

