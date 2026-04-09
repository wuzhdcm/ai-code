package com.wzh.aicodemother.utils;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;


/**
 * @Author wzh
 * @Date 2026/3/31 15:55
 */
@SpringBootTest
class WebScreenshotUtilsTest {

    @Test
    void  saveWebScreenshot() {
        String url = "https://www.codefather.cn";
        String screenShot = WebScreenshotUtils.saveWebPageScreenShot(url);
        Assertions.assertNotNull(screenShot);
    }

}