package com.roommate.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

/**
 * 发布/编辑合租招募帖子请求
 */
@Data
public class PostCreateRequest {

    @NotBlank(message = "标题不能为空")
    @Size(min = 5, max = 60, message = "标题长度需为 5-60 个字符")
    private String title;

    @NotBlank(message = "省份不能为空")
    private String province;

    @NotBlank(message = "城市不能为空")
    private String city;

    @NotBlank(message = "行政区不能为空")
    private String district;

    @NotBlank(message = "详细地址不能为空")
    @Size(max = 120, message = "地址过长")
    private String address;

    @Size(max = 50, message = "地铁线路描述过长")
    private String metroLine;

    @NotBlank(message = "户型不能为空")
    private String houseType;

    @NotBlank(message = "房间描述不能为空")
    @Size(max = 200, message = "房间描述最长 200 字")
    private String roomDesc;

    @NotNull(message = "月租金不能为空")
    @DecimalMin(value = "100", message = "月租金不能低于 100 元")
    private BigDecimal rent;

    @NotBlank(message = "押金方式不能为空")
    private String depositType;

    /** 0不限 1仅限男 2仅限女 */
    private Integer genderRequirement;

    @Size(max = 500, message = "室友期望最长 500 字")
    private String roommateExpectation;

    private String moveInTime;

    /** 有效期天数：7/30/60/90 */
    @NotNull(message = "请选择帖子有效期")
    @Min(value = 1, message = "有效期不正确")
    @Max(value = 365, message = "有效期最长 365 天")
    private Integer validDays;

    @NotEmpty(message = "请至少上传一张房源照片")
    @Size(max = 9, message = "房源照片最多 9 张")
    private List<String> roomImages;

    @NotEmpty(message = "请上传租赁合同或房东授权证明")
    @Size(max = 3, message = "合同/授权证明最多 3 张")
    private List<String> contractImages;
}
