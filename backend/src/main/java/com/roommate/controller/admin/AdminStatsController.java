package com.roommate.controller.admin;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.vo.LogVO;
import com.roommate.dto.vo.StatsVO;
import com.roommate.service.AdminService;
import com.roommate.service.OperationLogService;
import com.roommate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * 管理端-统计与日志
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminStatsController {

    private final AdminService adminService;
    private final OperationLogService logService;

    /** 统计概览（含发布趋势与活跃帖子） */
    @GetMapping("/stats")
    public Result<StatsVO> stats(@RequestParam(defaultValue = "7") int days) {
        return Result.ok(adminService.stats(days));
    }

    /** 当前管理员信息 */
    @GetMapping("/info")
    public Result<Map<String, Object>> info() {
        return Result.ok(adminService.adminInfo(SecurityUtil.currentId()));
    }

    /** 操作日志 */
    @GetMapping("/logs")
    public Result<PageResult<LogVO>> logs(@RequestParam(defaultValue = "1") int page,
                                          @RequestParam(defaultValue = "20") int size) {
        return Result.ok(logService.page(page, size));
    }
}
