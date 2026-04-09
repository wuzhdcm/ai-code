package com.wzh.aicodemother.service;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

/**
 * @Author wzh
 * @Date 2026/3/31 16:59
 */
public interface ProjectDownloadService {

    /**
     * 下载项目为zip
     * @param projectPath
     * @param downloadFileName
     * @param request
     * @return
     */
    void downloadProjectAsZip(String projectPath, String downloadFileName, HttpServletResponse request);
}
