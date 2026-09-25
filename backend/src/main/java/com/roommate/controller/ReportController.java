package com.roommate.controller;

import com.roommate.common.Result;
import com.roommate.dto.request.ReportCreateRequest;
import com.roommate.service.ReportService;
import com.roommate.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 举报/投诉/反馈接口
 */
@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    /** 提交举报/投诉/反馈 */
    @PostMapping
    public Result<Void> create(@Valid @RequestBody ReportCreateRequest req) {
        reportService.create(SecurityUtil.currentId(), req);
        return Result.ok("提交成功，平台将尽快核实处理", null);
    }
}
