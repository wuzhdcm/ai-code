package com.wzh.aicodemother.core.saver;

import cn.hutool.core.io.FileUtil;
import cn.hutool.core.util.StrUtil;
import com.wzh.aicodemother.constant.AppConstant;
import com.wzh.aicodemother.exception.BusinessException;
import com.wzh.aicodemother.exception.ErrorCode;
import com.wzh.aicodemother.model.enums.CodeGenTypeEnum;

import java.io.File;

/**
 * 抽象代码文件保存器-模板方法模式
 * @Author wzh
 * @Date 2026/3/23 16:59
 */
public abstract class CodeFileSaverTemplate<T> {

    /**
     * 文件保存根目录
     */

    protected static final String FILE_SAVE_ROOT_DIR = AppConstant.CODE_OUTPUT_ROOT_DIR;


    /**
     * 模板方法：保存代码的标准流程
     * @param request 代码结果对象
     * @param appId 应用id
     * @return 保存的目录
     */
    public  final File savaCode(T request, Long appId){
        //1.验证输入

        validateInput(request);

        //2.构建唯一目录
        String baseDirPath =  buildUniqueDir(appId);

        //3.保存文件（具体实现交给子类）
        saveFiles(request,baseDirPath);

        //4.返回文件目录
        return new File(baseDirPath);
    }


    /**
     * 构建唯一目录
     * @param appId 应用id
     * @return 目录路径
     */
    protected  final String buildUniqueDir(Long appId){
        if (appId == null){
            throw new BusinessException(ErrorCode.PARAMS_ERROR,"appId不能为空");
        }
        String codeType = getCodeType().getValue();
        String uniqueDirName = StrUtil.format("{}_{}", codeType , appId);
        String dirPath = FILE_SAVE_ROOT_DIR + File.separator + uniqueDirName;
        FileUtil.mkdir(dirPath);
        return dirPath;
    }

    /**
     * 验证输入参数
     * @param request 请求参数
     */
    protected  void validateInput(T request){
        if (request == null){
            throw new BusinessException(ErrorCode.SYSTEM_ERROR,"代码结果不能为空");
        }
    }

    /**
     * 写入文件
     * @param dirPath 目录路径
     * @param fileName 文件名
     * @param content 文件内容
     */

    public final void writeToFile(String dirPath, String fileName, String content){
        if (StrUtil.isNotBlank(content)){
            String filePath = dirPath + File.separator + fileName;
            FileUtil.writeString(content,filePath,"utf-8");
        }

    }

    /**
     * 获取代码类型(由子类实现)
     * @return 代码生成类型
     */
    protected abstract CodeGenTypeEnum getCodeType();

    /**
     * 保存文件(由子类实现)
     * @param request 请求参数
     * @param baseDirPath 基础目录
     */
    protected abstract void saveFiles(T request, String baseDirPath);
}
