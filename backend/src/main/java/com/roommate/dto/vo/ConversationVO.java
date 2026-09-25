package com.roommate.dto.vo;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 会话视图
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ConversationVO {

    private UserVO peer;
    private String lastMessage;
    private LocalDateTime lastTime;
    /** 对方发来的未读消息数 */
    private Long unreadCount;
}
