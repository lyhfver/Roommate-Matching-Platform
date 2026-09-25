package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 标签字典
 */
@Data
@TableName("tag_dict")
public class TagDict {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 维度编码：SLEEP/HYGIENE/SMOKING/SOCIAL/PET */
    private String dimension;

    /** 标签键（匹配引擎使用） */
    private String tagKey;

    /** 显示名 */
    private String name;

    private Integer sortOrder;
}
