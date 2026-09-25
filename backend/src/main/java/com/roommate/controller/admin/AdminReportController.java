package com.roommate.controller.admin;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.request.HandleReportRequest;
import com.roommate.dto.request.ReasonRequest;
import com.roommate.dto.vo.ReportVO;
import com.roommate.service.AdminService;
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

/**
 * 管理端-举报处理
 */
@RestController
@RequestMapping("/api/admin/reports")
@RequiredArgsConstructor
public class AdminReportController {

    private final AdminService adminService;

    /** 举报列表 */
    @GetMapping
    public Result<PageResult<ReportVO>> page(@RequestParam(required = false) Integer status,
                                             @RequestParam(required = false) Integer type,
                                             @RequestParam(defaultValue = "1") int page,
                                             @RequestParam(defaultValue = "10") int size) {
        return Result.ok(adminService.pageReports(status, type, page, size));
    }

    /** 处理举报 */
    @PostMapping("/{id}/handle")
    public Result<Void> handle(@PathVariable Long id, @Valid @RequestBody HandleReportRequest req) {
        adminService.handleReport(id, SecurityUtil.currentId(), req.getResult());
        return Result.ok("已处理", null);
    }

    /** 忽略举报 */
    @PostMapping("/{id}/ignore")
    public Result<Void> ignore(@PathVariable Long id, @Valid @RequestBody ReasonRequest req) {
        adminService.ignoreReport(id, SecurityUtil.currentId(), req.getReason());
        return Result.ok("已忽略", null);
    }
}
