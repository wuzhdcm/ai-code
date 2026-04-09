package com.wzh.aicodemother.core;

import cn.hutool.core.io.FileUtil;
import cn.hutool.core.util.IdUtil;
import cn.hutool.core.util.StrUtil;
import com.wzh.aicodemother.ai.model.HtmlCodeResult;
import com.wzh.aicodemother.ai.model.MultiFileCodeResult;
import com.wzh.aicodemother.model.enums.CodeGenTypeEnum;

import java.io.File;
import java.nio.charset.StandardCharsets;

/**
 * 文件保存器
 *
 * @Author wzh
 * @Date 2026/3/23 14:56
 */

@Deprecated
public class CodeFileSaver {

    /**
     * 文件保存根目录
     */

    public static final String FILE_SAVE_ROOT_DIR = System.getProperty("user.dir")  + "/tmp/code_output";

    /**
     * 保存html代码
     * @param htmlCodeResult html代码
     * @return 返回文件路径
     */
    public static File saveHtmlCodeResult(HtmlCodeResult htmlCodeResult) {
        String baseDirPath = buildUniqueDir(CodeGenTypeEnum.HTML.getValue());
        writeToFile(baseDirPath, "index.html", htmlCodeResult.getHtmlCode());
        return new File(baseDirPath);
    }


    /**
     * 保存多文件代码
     * @param result 多文件代码
     * @return 返回文件路径
     */
    public static File saveMultiFileCodeResult(MultiFileCodeResult result) {
        String baseDirPath = buildUniqueDir(CodeGenTypeEnum.MULTI_FILE.getValue());
        writeToFile(baseDirPath, "index.html", result.getHtmlCode());
        writeToFile(baseDirPath, "style.css", result.getCssCode());
        writeToFile(baseDirPath, "script.js", result.getJsCode());
        return new File(baseDirPath);
    }

    /**
     * 构建文件的唯一路径:tmp/code_output/bizType_雪花id
     * @param bizType 代码生成类型
     * @return 返回唯一路径
     */

    private static String buildUniqueDir(String bizType ) {

        String uniqueDirName = StrUtil.format("{}_{}", bizType , IdUtil.getSnowflakeNextIdStr());
        String dirPath = FILE_SAVE_ROOT_DIR + File.separator + uniqueDirName;
        FileUtil.mkdir(dirPath);
        return dirPath;
    }
    /**
     * 保存单个文件
     * @param dirPath  目录路径
     * @param fileName  文件名
     * @param context    文件内容
     */
    public static void writeToFile(String dirPath, String fileName , String context) {
        String filePath = dirPath + File.separator + fileName;

        FileUtil.writeString(context , filePath , StandardCharsets.UTF_8);

    }


}
