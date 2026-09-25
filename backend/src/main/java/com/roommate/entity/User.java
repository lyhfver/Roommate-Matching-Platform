package com.roommate.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * 用户（发帖人 / 找房人共用）
 */
@Data
@TableName("user")
public class User {

    @TableId(type = IdType.AUTO)
    private Long id;

    /** 手机号 */
    private String phone;

    /** BCrypt 密码 */
    private String password;

    private String nickname;

    /** 头像 URL */
    private String avatar;

    /** 性别：0保密 1男 2女 */
    private Integer gender;

    private String realName;

    private String idCard;

    /** 实名认证：0未认证 1已认证 */
    private Integer realNameVerified;

    private String securityQuestion;

    /** BCrypt 密保答案 */
    private String securityAnswer;

    private String bio;

    /** 账号状态：1正常 0封禁 */
    private Integer status;

    private LocalDateTime createTime;

    private LocalDateTime updateTime;
}
