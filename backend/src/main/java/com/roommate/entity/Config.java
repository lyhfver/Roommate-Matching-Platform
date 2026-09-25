package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 系统配置
 */
@Data
@TableName("config")
public class Config {

    @TableId(type = IdType.AUTO)
    private Long id;

    private String configKey;

    /** JSON 字符串 */
    private String configValue;

    private String description;

    private LocalDateTime updateTime;
}
