package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.roommate.common.BizException;
import com.roommate.common.PageResult;
import com.roommate.common.constant.UserStatus;
import com.roommate.dto.request.MessageSendRequest;
import com.roommate.dto.vo.ConversationVO;
import com.roommate.dto.vo.MessageVO;
import com.roommate.dto.vo.UserVO;
import com.roommate.entity.Message;
import com.roommate.entity.User;
import com.roommate.mapper.MessageMapper;
import com.roommate.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 站内消息服务（MVP：文本消息 + 未读提醒 + 会话列表）
 */
@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageMapper messageMapper;
    private final UserMapper userMapper;

    /**
     * 会话列表：按最近消息时间倒序
     */
    public List<ConversationVO> conversations(Long userId) {
        List<Message> recent = messageMapper.selectList(new LambdaQueryWrapper<Message>()
                .and(w -> w.eq(Message::getSenderId, userId).or().eq(Message::getReceiverId, userId))
                .orderByDesc(Message::getCreateTime)
                .last("LIMIT 500"));

        // 按对端用户分组，取每组最新一条
        Map<Long, Message> latest = new LinkedHashMap<>();
        for (Message msg : recent) {
            Long peerId = msg.getSenderId().equals(userId) ? msg.getReceiverId() : msg.getSenderId();
            latest.putIfAbsent(peerId, msg);
        }

        List<ConversationVO> result = new ArrayList<>();
        for (Map.Entry<Long, Message> entry : latest.entrySet()) {
            Long peerId = entry.getKey();
            Message last = entry.getValue();
            User peer = userMapper.selectById(peerId);
            if (peer == null) {
                continue;
            }
            Long unread = messageMapper.selectCount(new LambdaQueryWrapper<Message>()
                    .eq(Message::getSenderId, peerId)
                    .eq(Message::getReceiverId, userId)
                    .eq(Message::getIsRead, 0));
            result.add(new ConversationVO(UserVO.of(peer), last.getContent(), last.getCreateTime(), unread));
        }
        result.sort(Comparator.comparing(ConversationVO::getLastTime).reversed());
        return result;
    }

    /**
     * 与某人的聊天记录（按时间倒序分页，返回后翻转为正序展示），并标记对方消息已读
     */
    @Transactional
    public PageResult<MessageVO> conversation(Long userId, Long peerId, int pageNum, int pageSize) {
        // 标记已读
        messageMapper.update(null, new com.baomidou.mybatisplus.core.conditions.update.LambdaUpdateWrapper<Message>()
                .eq(Message::getSenderId, peerId)
                .eq(Message::getReceiverId, userId)
                .eq(Message::getIsRead, 0)
                .set(Message::getIsRead, 1));

        Page<Message> p = messageMapper.selectPage(new Page<>(pageNum, pageSize),
                new LambdaQueryWrapper<Message>()
                        .and(w -> w.and(x -> x.eq(Message::getSenderId, userId).eq(Message::getReceiverId, peerId))
                                .or(x -> x.eq(Message::getSenderId, peerId).eq(Message::getReceiverId, userId)))
                        .orderByDesc(Message::getCreateTime));
        List<MessageVO> records = p.getRecords().stream()
                .map(this::toVO)
                .sorted(Comparator.comparing(MessageVO::getCreateTime))
                .toList();
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(), records);
    }

    /**
     * 发送消息
     */
    public MessageVO send(Long userId, MessageSendRequest req) {
        if (req.getReceiverId().equals(userId)) {
            throw new BizException("不能给自己发送消息");
        }
        User receiver = userMapper.selectById(req.getReceiverId());
        if (receiver == null) {
            throw new BizException("接收者不存在");
        }
        if (UserStatus.BANNED == receiver.getStatus()) {
            throw new BizException("对方账号已被封禁，无法发送消息");
        }
        Message message = new Message();
        message.setSenderId(userId);
        message.setReceiverId(req.getReceiverId());
        message.setContent(req.getContent().trim());
        message.setIsRead(0);
        messageMapper.insert(message);
        return toVO(message);
    }

    /**
     * 未读消息总数（顶栏提醒）
     */
    public long unreadCount(Long userId) {
        return messageMapper.selectCount(new LambdaQueryWrapper<Message>()
                .eq(Message::getReceiverId, userId)
                .eq(Message::getIsRead, 0));
    }

    private MessageVO toVO(Message message) {
        return new MessageVO(message.getId(), message.getSenderId(), message.getReceiverId(),
                message.getContent(), message.getIsRead(), message.getCreateTime());
    }
}
