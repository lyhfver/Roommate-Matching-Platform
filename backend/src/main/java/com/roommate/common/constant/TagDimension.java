package com.roommate.common.constant;

/**
 * 生活方式标签维度
 */
public final class TagDimension {

    private TagDimension() {
    }

    public static final String SLEEP = "SLEEP";
    public static final String HYGIENE = "HYGIENE";
    public static final String SMOKING = "SMOKING";
    public static final String SOCIAL = "SOCIAL";
    public static final String PET = "PET";

    public static String nameOf(String dimension) {
        return switch (dimension) {
            case SLEEP -> "作息";
            case HYGIENE -> "卫生";
            case SMOKING -> "吸烟";
            case SOCIAL -> "社交";
            case PET -> "宠物";
            default -> dimension;
        };
    }
}
