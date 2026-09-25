package com.roommate.controller;

import com.roommate.common.Result;
import com.roommate.dto.vo.RegionVO;
import com.roommate.service.RegionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * 地区接口（省市区三级）
 */
@RestController
@RequestMapping("/api/regions")
@RequiredArgsConstructor
public class RegionController {

    private final RegionService regionService;

    /** 省市区三级树 */
    @GetMapping("/tree")
    public Result<List<RegionVO>> tree() {
        return Result.ok(regionService.tree());
    }
}
