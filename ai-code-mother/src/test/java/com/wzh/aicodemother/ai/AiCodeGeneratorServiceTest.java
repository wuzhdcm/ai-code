package com.wzh.aicodemother.ai;

import com.wzh.aicodemother.ai.model.HtmlCodeResult;
import com.wzh.aicodemother.ai.model.MultiFileCodeResult;
import jakarta.annotation.Resource;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @Author wzh
 * @Date 2026/3/23 14:31
 */
@SpringBootTest
class AiCodeGeneratorServiceTest {

    @Resource
    private AiCodeGeneratorService aiCodeGeneratorService;

    @Test
    void generateHtmlCode() {
        HtmlCodeResult result = aiCodeGeneratorService.generateHtmlCode("做个程序员Starry的博客，不超过 20 行");
        Assertions.assertNotNull(result);

    }

    @Test
    void generateMultiFileCode() {
        MultiFileCodeResult result = aiCodeGeneratorService.generateMultiFileCode("做个程序员Starry的留言板，不超过 50 行");
        Assertions.assertNotNull(result);
    }
}