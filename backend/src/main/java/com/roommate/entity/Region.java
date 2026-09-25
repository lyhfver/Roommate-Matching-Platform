package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

/**
 * 省市区地区字典
 */
@Data
@TableName("region")
public class Region {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 父级 ID（省级为 0） */
    private Long parentId;

    private String name;

    /** 1省 2市 3区 */
    private Integer level;

    private Integer sortOrder;
}
