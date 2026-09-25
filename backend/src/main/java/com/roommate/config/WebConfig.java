package com.roommate.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

/**
 * Web MVC 配置：上传文件静态资源映射
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final String uploadPath;
    private final String urlPrefix;

    public WebConfig(@Value("${app.upload.path}") String uploadPath,
                     @Value("${app.upload.url-prefix}") String urlPrefix) {
        this.uploadPath = uploadPath;
        this.urlPrefix = urlPrefix;
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String absolute = Paths.get(uploadPath).toAbsolutePath().normalize().toUri().toString();
        registry.addResourceHandler(urlPrefix + "/**").addResourceLocations(absolute);
    }
}
