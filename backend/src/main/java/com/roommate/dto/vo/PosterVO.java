package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 发帖人视图
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PosterVO {

    private Long id;
    private String nickname;
    private String avatar;
    private Integer gender;
    private Integer realNameVerified;
    private String bio;
    private List<TagVO> tags;
}
