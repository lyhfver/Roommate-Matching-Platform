package com.roommate.controller;

import com.roommate.common.PageResult;
import com.roommate.common.Result;
import com.roommate.dto.vo.PostVO;
import com.roommate.service.BrowseHistoryService;
import com.roommate.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 浏览记录接口
 */
@RestController
@RequestMapping("/api/history")
@RequiredArgsConstructor
public class HistoryController {

    private final BrowseHistoryService historyService;

    /** 浏览历史列表 */
    @GetMapping
    public Result<PageResult<PostVO>> list(@RequestParam(defaultValue = "1") int page,
                                           @RequestParam(defaultValue = "10") int size) {
        return Result.ok(historyService.list(SecurityUtil.currentId(), page, size));
    }
}
