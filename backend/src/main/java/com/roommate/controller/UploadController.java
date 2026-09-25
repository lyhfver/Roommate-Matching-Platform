package com.roommate.controller;

import com.roommate.common.Result;
import com.roommate.service.UploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

/**
 * 文件上传接口
 */
@RestController
@RequestMapping("/api/upload")
@RequiredArgsConstructor
public class UploadController {

    private final UploadService uploadService;

    /**
     * 上传图片
     *
     * @param purpose room 房源照片 / contract 合同授权证明（自动加水印）/ avatar 头像
     */
    @PostMapping("/image")
    public Result<Map<String, String>> uploadImage(@RequestParam("file") MultipartFile file,
                                                   @RequestParam("purpose") String purpose) {
        String url = uploadService.saveImage(file, purpose);
        return Result.ok("上传成功", Map.of("url", url));
    }
}
