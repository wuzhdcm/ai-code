package com.wzh.aicodemother.service;

import com.mybatisflex.core.query.QueryWrapper;
import com.mybatisflex.core.service.IService;
import com.wzh.aicodemother.model.dto.user.UserQueryRequest;
import com.wzh.aicodemother.model.entity.User;
import com.wzh.aicodemother.model.vo.LoginUserVO;
import com.wzh.aicodemother.model.vo.UserVO;
import jakarta.servlet.http.HttpServletRequest;

import java.util.List;

/**
 * 用户 服务层。
 *
 * @author wzh
 */
public interface UserService extends IService<User> {

    /**
     * 用户注册
     *
     * @param userAccount   用户账户
     * @param userPassword  用户密码
     * @param checkPassword 校验密码
     * @return 新用户 id
     */
    long userRegister(String userAccount, String userPassword, String checkPassword);

    /**
     *获取脱敏后的用户信息
     *
     * @param user 用户
     * @return
     */
    LoginUserVO getLoginUserVo(User user);


    /**
     * 用户登录
     * @param userAccount 用户账号
     * @param userPassword 用户密码
     * @param request
     * @return 脱敏后的用户信息
     */
    LoginUserVO userLogin(String userAccount, String userPassword, HttpServletRequest request);

    /**
     * 获取当前用户信息
     * @param request
     * @return
     */
    User getLoginUser(HttpServletRequest request);

    /**
     * 用户注销
     *
     * @param request
     * @return 注销是否成功
     */
    boolean userLogout(HttpServletRequest request);


    /**
     * 用户脱敏信息
     * @param user
     * @return
     */
    UserVO getUserVo(User user);

    /**
     * 获取脱敏后的用户信息（分页）
     * @param userList
     * @return
     */
    List<UserVO> getUserVoList(List<User> userList);

    /**
     * 根据查询条件构造查询参数
     * @param userQueryRequest
     * @return
     */
    QueryWrapper getQueryWrapper(UserQueryRequest userQueryRequest);


    /**
     * 加密
     * @param userPassword 用户密码
     * @return 加密后
     */
    String getEncryptPassword(String userPassword);


}
