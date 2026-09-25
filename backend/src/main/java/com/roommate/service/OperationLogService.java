package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.roommate.common.PageResult;
import com.roommate.dto.vo.LogVO;
import com.roommate.entity.Admin;
import com.roommate.entity.OperationLog;
import com.roommate.mapper.AdminMapper;
import com.roommate.mapper.OperationLogMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 操作日志服务：敏感操作留痕
 */
@Service
@RequiredArgsConstructor
public class OperationLogService {

    private final OperationLogMapper logMapper;
    private final AdminMapper adminMapper;

    public void record(Long adminId, String action, String targetType, Long targetId, String detail) {
        OperationLog log = new OperationLog();
        log.setAdminId(adminId);
        log.setAction(action);
        log.setTargetType(targetType);
        log.setTargetId(targetId);
        log.setDetail(detail);
        logMapper.insert(log);
    }

    public PageResult<LogVO> page(int pageNum, int pageSize) {
        Page<OperationLog> p = logMapper.selectPage(new Page<>(pageNum, pageSize),
                new LambdaQueryWrapper<OperationLog>().orderByDesc(OperationLog::getCreateTime));
        List<Long> adminIds = p.getRecords().stream().map(OperationLog::getAdminId).distinct().toList();
        Map<Long, String> adminNames = adminIds.isEmpty() ? Map.of()
                : adminMapper.selectBatchIds(adminIds).stream()
                .collect(Collectors.toMap(Admin::getId, Admin::getNickname, (a, b) -> a));
        List<LogVO> records = p.getRecords().stream()
                .map(log -> new LogVO(log.getId(), adminNames.getOrDefault(log.getAdminId(), "未知"),
                        log.getAction(), log.getTargetType(), log.getTargetId(), log.getDetail(),
                        log.getCreateTime()))
                .toList();
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(), records);
    }
}
