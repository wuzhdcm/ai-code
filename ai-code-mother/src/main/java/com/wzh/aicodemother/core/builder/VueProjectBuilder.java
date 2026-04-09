package com.wzh.aicodemother.core.builder;

import cn.hutool.core.util.RuntimeUtil;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.io.File;


/**
 * @Author wzh
 * @Date 2026/3/30 17:36
 */
@Slf4j
@Component
public class VueProjectBuilder {

    /**
     * 异步构建Vue项目
     * @param projectPath 项目路径
     */
    public void buildProjectAsync(String projectPath) {
        Thread.ofVirtual().name("vue-builder-"+System.currentTimeMillis())
                .start(() ->{
                    try {
                        buildProject(projectPath);
                    }catch (Exception e){
                        log.error("异步构建Vue项目时发生异常：{}",e.getMessage(),e);
        }

                });

    }

    /**
     * 构建VUE项目
     * @param projectPath 项目路径
     * @return 构建结果
     */
    public boolean buildProject(String projectPath) {
        File projectDir = new File(projectPath);
        if (!projectDir.exists() || !projectDir.isDirectory()) {
            log.error("项目目录不存在: {}", projectDir.getAbsolutePath());
            return false;
        }
        //检查是否有package.json文件
        File packageJsonFile = new File(projectDir, "package.json");
        if (!packageJsonFile.exists()) {
            log.error("项目目录中没有package.json文件: {}", projectPath);
            return false;
        }
        log.info("开始构建VUE项目：{}", projectPath);
        //执行npm install
        if (!executeNpmInstall(projectDir)) {
            log.error("npm install 失败:{}",projectPath);
            return false;
        }
        //执行npm run build
        if (!executeNpmBuild(projectDir)) {
            log.error("npm run build 失败:{}" ,projectPath);
            return false;
        }
        //验证dist目录是否生成
        File distDir = new File(projectDir, "dist");
        if (!distDir.exists() || !distDir.isDirectory()) {
            log.error("构建完成，但dist目录没有生成:{}",projectPath);
            return false;
        }
        log.info("VUE项目构建完成,dist目录：{}", projectPath);
        return true;
        }


    /**
     * 执行 npm install 命令
     */
    private boolean executeNpmInstall(File projectDir) {
        log.info("执行 npm install...");
        String command = String.format("%s install", buildCommand("npm"));
        return executeCommand(projectDir, command, 300); // 5分钟超时
    }

    /**
     * 执行 npm run build 命令
     */
    private boolean executeNpmBuild(File projectDir) {
        log.info("执行 npm run build...");
        String command = String.format("%s run build", buildCommand("npm"));
        return executeCommand(projectDir, command, 180); // 3分钟超时
    }



    /**
     * 根据操作系统构建命令
     *
     * @param baseCommand 基础命令
     * @return 构建后的命令
     */
    private String buildCommand(String baseCommand) {
        if (isWindows()) {
            return baseCommand + ".cmd";
        }
        return baseCommand;
    }


    /**
     *  操作系统检测
     *
     * @return
     */
    private boolean isWindows() {
        return System.getProperty("os.name").toLowerCase().contains("windows");
    }





    /**
     * 执行命令
     *
     * @param workingDir     工作目录
     * @param command        命令字符串
     * @param timeoutSeconds 超时时间（秒）
     * @return 是否执行成功
     */
    private boolean executeCommand(File workingDir, String command, int timeoutSeconds) {
        try {
            log.info("在目录 {} 中执行命令: {}", workingDir.getAbsolutePath(), command);
            Process process = RuntimeUtil.exec(
                    null,
                    workingDir,
                    command.split("\\s+") // 命令分割为数组
            );
            // 等待进程完成，设置超时
            // 1. 计算超时的截止时间点 (当前时间 + 超时毫秒数)
            // 这里直接做乘法，不需要 TimeUnit
            long deadline = System.currentTimeMillis() + (long) timeoutSeconds * 1000;

            // 2. 循环检查进程状态
            while (process.isAlive()) {
                // 3. 检查是否超时
                if (System.currentTimeMillis() > deadline) {
                    log.error("命令执行超时 ({}秒)，强制终止进程", timeoutSeconds);
                    process.destroyForcibly(); // 强制杀掉进程
                    return false;
                }
                // 4. 暂停一小会儿，避免 CPU 占用过高 (比如每次睡 100 毫秒)
                try {
                    Thread.sleep(100);
                } catch (InterruptedException e) {
                    // 如果当前线程被中断，也视为失败
                    Thread.currentThread().interrupt();
                    return false;
                }
            }
            // 如果循环结束，说明进程正常结束了（且没超时）
            int exitCode = process.exitValue();
            if (exitCode == 0) {
                log.info("命令执行成功: {}", command);
                return true;
            } else {
                log.error("命令执行失败，退出码: {}", exitCode);
                return false;
            }
        } catch (Exception e) {
            log.error("执行命令失败: {}, 错误信息: {}", command, e.getMessage());
            return false;
        }
    }

}
