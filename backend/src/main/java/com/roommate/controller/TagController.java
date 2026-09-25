package com.roommate.controller;

import com.roommate.common.Result;
import com.roommate.dto.vo.DimensionGroupVO;
import com.roommate.service.TagService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 标签字典接口
 */
@RestController
@RequestMapping("/api/tags")
@RequiredArgsConstructor
public class TagController {

    private final TagService tagService;

    /** 生活方式标签字典（按维度分组） */
    @GetMapping
    public Result<List<DimensionGroupVO>> list() {
        return Result.ok(tagService.listGrouped());
    }
}
