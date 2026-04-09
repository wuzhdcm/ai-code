document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = this.querySelector('input[type="text"]').value;
    const password = this.querySelector('input[type="password"]').value;
    
    if(username && password) {
        alert(`欢迎回来，${username}！`);
        // 实际应用中这里会有服务器验证逻辑
        // this.reset(); // 可取消注释以清空表单
    } else {
        alert('请输入用户名和密码！');
    }
});