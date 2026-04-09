package com.wzh.aicodemother.service;

import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.core.service.IService;
import com.wzh.aicodemother.common.BaseResponse;
import com.wzh.aicodemother.model.dto.app.AppAddRequest;
import com.wzh.aicodemother.model.dto.app.AppQueryRequest;
import com.wzh.aicodemother.model.entity.App;
import com.wzh.aicodemother.model.entity.User;
import com.wzh.aicodemother.model.vo.AppVO;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.RequestBody;
import reactor.core.publisher.Flux;

import java.util.List;

/**
 * 应用 服务层。
 *
 * @author wzh
 */
public interface AppService extends IService<App> {


    /**
     * 异步生成应用截图
     * @param appId 应用id
     * @param appUrl 应用url
     */
    void generateAppScreenshotAsync(Long appId, String appUrl);

    /**
     * 创建应用
     * @param app 应用
     * @return 应用对象（脱敏）
     */
    AppVO getAppVO(App app);

    /**
     * 获取查询条件
     * @param appQueryRequest 查询条件
     * @return 请求体
     */

    QueryWrapper getQueryWrapper(AppQueryRequest appQueryRequest);

    /**
     * 获取应用列表(脱敏)
     * @param appList 应用列表
     * @return 应用列表
     */
    List<AppVO> getAppVOList(List<App> appList);


    /**
     * 创建应用
     * @param appAddRequest 应用添加请求
     * @param loginUser 登录用户
     * @return 应用id
     */
    Long createApp(AppAddRequest appAddRequest, User loginUser);


    /**
     *   通过对话生成应用代码
     *
     * @param appId 应用id
     * @param message 对话内容
     * @param loginUser 登录用户
     * @return
     */
    Flux<String> chatToGenCode(Long appId, String message, User loginUser);


    /**
     * 部署应用
     * @param appId 应用id
     * @param loginUser 登录用户
     * @return 应用部署的地址
     */

    String deployApp(Long appId, User loginUser);
}
