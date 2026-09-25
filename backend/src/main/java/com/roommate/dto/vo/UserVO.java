package com.roommate.dto.vo;

import com.roommate.entity.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 用户视图（不含敏感字段）
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserVO {

    private Long id;
    private String phone;
    private String nickname;
    private String avatar;
    private Integer gender;
    private Integer realNameVerified;
    private String bio;
    private Integer status;
    private java.time.LocalDateTime createTime;
    private List<TagVO> tags;

    public static UserVO of(User user) {
        return new UserVO(user.getId(), user.getPhone(), user.getNickname(), user.getAvatar(),
                user.getGender(), user.getRealNameVerified(), user.getBio(),
                user.getStatus(), user.getCreateTime(), null);
    }
}
