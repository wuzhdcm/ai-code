package com.wzh.aicodemother.core.Parser;

import com.wzh.aicodemother.exception.BusinessException;
import com.wzh.aicodemother.exception.ErrorCode;
import com.wzh.aicodemother.model.enums.CodeGenTypeEnum;

/**
 * 代码解析器执行器
 * 根据代码生成类执行相应的解析逻辑
 *
 * @Author wzh
 * @Date 2026/3/23 16:49
 */
public class CodeParserExecutor {

    public static final HtmlCodeParser htmlCodeParser = new HtmlCodeParser();

    public static final MultiFileCodeParser multiFileCodeParser = new MultiFileCodeParser();

    /**
     * 根据代码生成类型执行相应的解析逻辑
     * @param codeContent 代码内容
     * @param codeGenTypeEnum 代码生成类型
     * @return 解析结果(htmlCodeResult或multiFileCodeResult)
     */
    public static Object executeParser(String codeContent , CodeGenTypeEnum codeGenTypeEnum) {
        return switch (codeGenTypeEnum){
            case HTML -> htmlCodeParser.parseCode(codeContent);
            case MULTI_FILE -> multiFileCodeParser.parseCode(codeContent);
            default -> throw new BusinessException(ErrorCode.SYSTEM_ERROR, "不支持的代码生成类型");
        };
    }
}
