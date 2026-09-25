package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.roommate.common.BizException;
import com.roommate.common.constant.ReportStatus;
import com.roommate.common.constant.ReportType;
import com.roommate.dto.request.ReportCreateRequest;
import com.roommate.entity.Post;
import com.roommate.entity.Report;
import com.roommate.entity.User;
import com.roommate.mapper.PostMapper;
import com.roommate.mapper.ReportMapper;
import com.roommate.mapper.UserMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 举报/投诉/反馈服务
 */
@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportMapper reportMapper;
    private final PostMapper postMapper;
    private final UserMapper userMapper;

    /**
     * 提交举报/投诉/反馈
     */
    @Transactional
    public void create(Long userId, ReportCreateRequest req) {
        if (req.getType() == null
                || (req.getType() != ReportType.POST && req.getType() != ReportType.USER
                && req.getType() != ReportType.FEEDBACK)) {
            throw new BizException("举报类型不正确");
        }
        if (req.getType() == ReportType.POST) {
            Post post = postMapper.selectById(req.getTargetId());
            if (post == null) {
                throw new BizException("举报的帖子不存在");
            }
            if (post.getUserId().equals(userId)) {
                throw new BizException("不能举报自己发布的帖子");
            }
        } else if (req.getType() == ReportType.USER) {
            User target = userMapper.selectById(req.getTargetId());
            if (target == null) {
                throw new BizException("投诉的用户不存在");
            }
            if (target.getId().equals(userId)) {
                throw new BizException("不能投诉自己");
            }
        }
        // 同一用户对同一目标存在待处理举报时，禁止重复提交
        Long pending = reportMapper.selectCount(new LambdaQueryWrapper<Report>()
                .eq(Report::getReporterId, userId)
                .eq(Report::getType, req.getType())
                .eq(Report::getTargetId, req.getTargetId())
                .eq(Report::getStatus, ReportStatus.PENDING));
        if (pending > 0) {
            throw new BizException("您已提交过相同举报，平台正在处理中");
        }
        Report report = new Report();
        report.setReporterId(userId);
        report.setType(req.getType());
        report.setTargetId(req.getTargetId());
        report.setReason(req.getReason().trim());
        report.setDetail(req.getDetail());
        report.setStatus(ReportStatus.PENDING);
        reportMapper.insert(report);
    }
}
