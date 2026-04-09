package com.wzh.aicodemother.service;

/**
 * 截图服务
 * @Author wzh
 * @Date 2026/3/31 16:29
 */
public interface ScreenshotService {

    /**
     * 通用的截图服务可以得到访问地址
     * @param webUrl
     * @return
     */
    String generateAndUploadScreenshot(String webUrl);
}
