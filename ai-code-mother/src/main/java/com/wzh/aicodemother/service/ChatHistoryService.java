package com.wzh.aicodemother.service;

import com.mybatisflex.core.paginate.Page;
import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.core.service.IService;
import com.wzh.aicodemother.model.dto.chathistory.ChatHistoryQueryRequest;
import com.wzh.aicodemother.model.entity.ChatHistory;
import com.wzh.aicodemother.model.entity.User;
import dev.langchain4j.memory.chat.MessageWindowChatMemory;

import java.time.LocalDateTime;

/**
 * 对话历史 服务层。
 *
 * @author wzh
 */
public interface ChatHistoryService extends IService<ChatHistory> {

    /**
     * 添加对话历史记录。
     * @param appId 应用ID
     * @param message 消息内容
     * @param messageType 消息类型
     * @param userId 用户ID
     * @return 是否添加成功
     */
    boolean addChatMessage(Long appId, String message, String messageType, Long userId);

    /**
     * 根据应用ID删除对话历史记录。
     * @param appId 应用ID
     * @return 是否删除成功
     */

    boolean deleteByAppId(Long appId);

    /**
     * 根据应用ID分页查询对话历史记录。
     * @param appId 应用ID
     * @param pageSize 每页大小
     * @param lastCreateTime 最后创建时间
     * @param loginUser 登录用户
     * @return 对话历史记录分页结果
     */

    Page<ChatHistory> listAppChatHistoryByPage(Long appId, int pageSize,
                                               LocalDateTime lastCreateTime,
                                               User loginUser);


    /**
     * 将对话历史记录加载到内存中。
     * @param appId 应用ID
     * @param chatMemory 内存对象
     * @param maxCount 最大数量
     * @return 加载的数量
     */
    int loadChatHistoryToMemory(long appId, MessageWindowChatMemory chatMemory, int maxCount);

    /**
     * 获取查询条件。
     * @param chatHistoryQueryRequest 查询请求
     * @return 查询条件
     */

    QueryWrapper getQueryWrapper(ChatHistoryQueryRequest chatHistoryQueryRequest);
}
