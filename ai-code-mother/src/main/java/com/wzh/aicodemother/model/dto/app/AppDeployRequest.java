package com.wzh.aicodemother.model.dto.app;

import lombok.Data;

import java.io.Serializable;

/**
 *
 * @description: 应用部署请求
 * @author: wzh
 */
@Data
public class AppDeployRequest implements Serializable {

    /**
     * 应用 id
     */
    private Long appId;

    private static final long serialVersionUID = 1L;
}
