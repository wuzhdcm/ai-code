package com.wzh.aicodemother.ai.model;

import lombok.Data;

/**
 * html代码结果
 */
@Data
public class HtmlCodeResult {

    /**
     * html代码
     */
    private String htmlCode;

    /**
     * 代码描述
     */
    private String description;
}
