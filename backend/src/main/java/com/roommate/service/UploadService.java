package com.roommate.service;

import com.roommate.common.BizException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.AlphaComposite;
import java.awt.Color;
import java.awt.Font;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

/**
 * 文件上传服务：本地磁盘存储
 * 合同/授权证明图片自动添加「仅供合租验证使用」水印，保护隐私
 */
@Slf4j
@Service
public class UploadService {

    private static final Set<String> ALLOWED_EXT = Set.of("jpg", "jpeg", "png", "webp");
    private static final List<String> PURPOSES = List.of("room", "contract", "avatar");
    private static final String WATERMARK = "仅供合租验证使用";

    private final String uploadPath;
    private final String urlPrefix;

    public UploadService(@Value("${app.upload.path}") String uploadPath,
                         @Value("${app.upload.url-prefix}") String urlPrefix) {
        this.uploadPath = uploadPath;
        this.urlPrefix = urlPrefix;
    }

    /**
     * 保存图片，返回访问 URL
     *
     * @param purpose room 房源照片 / contract 合同授权证明 / avatar 头像
     */
    public String saveImage(MultipartFile file, String purpose) {
        if (file == null || file.isEmpty()) {
            throw new BizException("请选择要上传的文件");
        }
        if (!PURPOSES.contains(purpose)) {
            throw new BizException("非法的上传用途");
        }
        String original = file.getOriginalFilename() == null ? "" : file.getOriginalFilename();
        String ext = extOf(original);
        if (!ALLOWED_EXT.contains(ext)) {
            throw new BizException("仅支持 jpg/jpeg/png/webp 格式图片");
        }
        // 合同/授权证明需加水印（依赖 Java 图像解码），webp 无法解码，明确拒绝
        if ("contract".equals(purpose) && "webp".equals(ext)) {
            throw new BizException("合同/授权证明请使用 jpg 或 png 格式");
        }
        if (file.getSize() > 5 * 1024 * 1024L) {
            throw new BizException("单张图片不能超过 5MB");
        }

        String dateDir = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String baseName = UUID.randomUUID().toString().replace("-", "");
        // 合同图片统一转为 jpg（png 保留透明通道），其余按原格式保存
        String outExt = "contract".equals(purpose) && !"png".equals(ext) ? "jpg" : ext;
        String filename = baseName + "." + outExt;
        File dir = new File(uploadPath, dateDir);
        if (!dir.exists() && !dir.mkdirs()) {
            throw new BizException("上传目录创建失败");
        }
        File target = new File(dir, filename);

        try {
            if ("contract".equals(purpose)) {
                BufferedImage watermarked = watermark(file, ext);
                ImageIO.write(watermarked, outExt, target);
            } else {
                // 显式流复制（transferTo 依赖文件系统 rename，跨目录/跨盘符时可能失败）
                try (java.io.InputStream in = file.getInputStream()) {
                    java.nio.file.Files.copy(in, target.toPath(),
                            java.nio.file.StandardCopyOption.REPLACE_EXISTING);
                }
            }
        } catch (IOException e) {
            log.error("图片保存失败", e);
            throw new BizException("图片保存失败，请重试");
        }

        return urlPrefix + "/" + dateDir + "/" + filename;
    }

    /**
     * 添加半透明斜向水印
     */
    private BufferedImage watermark(MultipartFile file, String ext) throws IOException {
        BufferedImage image = ImageIO.read(file.getInputStream());
        if (image == null) {
            throw new IOException("无法解析图片内容");
        }
        int w = image.getWidth();
        int h = image.getHeight();
        BufferedImage out = new BufferedImage(w, h, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = out.createGraphics();
        g.drawImage(image, 0, 0, null);
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setComposite(AlphaComposite.getInstance(AlphaComposite.SRC_OVER, 0.22f));
        g.setColor(new Color(13, 148, 136));
        int fontSize = Math.max(28, w / 16);
        g.setFont(new Font("Microsoft YaHei", Font.BOLD, fontSize));
        g.rotate(-Math.toRadians(30), w / 2.0, h / 2.0);
        int step = fontSize * 3;
        for (int x = -h; x < w + h; x += step) {
            for (int y = -h; y < h + h; y += step) {
                g.drawString(WATERMARK, x, y);
            }
        }
        g.dispose();
        return out;
    }

    private String extOf(String filename) {
        int dot = filename.lastIndexOf('.');
        if (dot < 0) {
            throw new BizException("文件缺少扩展名");
        }
        return filename.substring(dot + 1).toLowerCase(Locale.ROOT);
    }
}
