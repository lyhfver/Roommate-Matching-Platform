package com.roommate.controller;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.request.MessageSendRequest;
import com.roommate.dto.vo.ConversationVO;
import com.roommate.dto.vo.MessageVO;
import com.roommate.service.MessageService;
import com.roommate.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 站内消息接口
 */
@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    /** 会话列表 */
    @GetMapping("/conversations")
    public Result<List<ConversationVO>> conversations() {
        return Result.ok(messageService.conversations(SecurityUtil.currentId()));
    }

    /** 与某人的聊天记录（自动标记已读） */
    @GetMapping("/conversation/{peerId}")
    public Result<PageResult<MessageVO>> conversation(@PathVariable Long peerId,
                                                      @RequestParam(defaultValue = "1") int page,
                                                      @RequestParam(defaultValue = "20") int size) {
        return Result.ok(messageService.conversation(SecurityUtil.currentId(), peerId, page, size));
    }

    /** 发送消息 */
    @PostMapping
    public Result<MessageVO> send(@Valid @RequestBody MessageSendRequest req) {
        return Result.ok("发送成功", messageService.send(SecurityUtil.currentId(), req));
    }

    /** 未读消息总数 */
    @GetMapping("/unread-count")
    public Result<Long> unreadCount() {
        return Result.ok(messageService.unreadCount(SecurityUtil.currentId()));
    }
}
