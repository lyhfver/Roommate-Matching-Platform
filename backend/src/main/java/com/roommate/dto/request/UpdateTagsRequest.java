package com.roommate.dto.request;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

/**
 * 更新生活方式标签请求
 */
@Data
public class UpdateTagsRequest {

    @NotEmpty(message = "请至少选择一个标签")
    private List<Long> tagIds;
}
