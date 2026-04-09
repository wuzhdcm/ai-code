document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = this.querySelector('input[type="text"]').value;
    const password = this.querySelector('input[type="password"]').value;
    if(username && password) {
        alert(`欢迎 ${username}! 登录成功（演示）`);
        this.reset();
    } else {
        alert('请填写所有字段');
    }
});