package com.roommate.dto.vo;

import com.roommate.entity.TagDict;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 标签视图
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class TagVO {

    private Long id;
    private String dimension;
    private String tagKey;
    private String name;

    public static TagVO of(TagDict tag) {
        return new TagVO(tag.getId(), tag.getDimension(), tag.getTagKey(), tag.getName());
    }
}
