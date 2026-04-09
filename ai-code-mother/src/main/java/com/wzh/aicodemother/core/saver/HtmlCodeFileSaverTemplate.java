package com.wzh.aicodemother.core.saver;

import cn.hutool.core.util.StrUtil;
import com.wzh.aicodemother.ai.model.HtmlCodeResult;
import com.wzh.aicodemother.exception.BusinessException;
import com.wzh.aicodemother.exception.ErrorCode;
import com.wzh.aicodemother.model.enums.CodeGenTypeEnum;

import java.io.File;

/**
 * @Author wzh
 * @Date 2026/3/23 17:19
 */
public class HtmlCodeFileSaverTemplate extends CodeFileSaverTemplate<HtmlCodeResult>{
    @Override
    protected CodeGenTypeEnum getCodeType() {
        return CodeGenTypeEnum.HTML;
    }

    @Override
    protected void saveFiles(HtmlCodeResult htmlCodeResult , String baseDirPath) {
        writeToFile(baseDirPath , "index.html", htmlCodeResult.getHtmlCode());
    }

    @Override
    protected void validateInput(HtmlCodeResult request) {
        super.validateInput(request);
        if (StrUtil.isBlank(request.getHtmlCode())){
            throw new BusinessException(ErrorCode.SYSTEM_ERROR,"HTML代码不能为空");
        }
    }
}
