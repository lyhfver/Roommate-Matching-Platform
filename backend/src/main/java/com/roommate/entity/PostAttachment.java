package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 帖子附件（房源照片 / 合同或房东授权证明）
 */
@Data
@TableName("post_attachment")
public class PostAttachment {

    @TableId(type = IdType.AUTO)
    private Long id;

    private Long postId;

    /** 1房源照片 2合同/授权证明 */
    private Integer type;

    private String url;

    private LocalDateTime createTime;
}
