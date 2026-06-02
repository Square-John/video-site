<template>
    <div class="login">
        <h1>登录页</h1>
        <el-form :model="loginFormData" :rules="rules" ref="loginForm">
            <el-form-item label="用户名" prop="userName">
                <el-input clearable v-model="loginFormData.userName"></el-input>
            </el-form-item>

            <el-form-item label="密码" prop="password">
                <el-input
                    show-password
                    type="password"
                    v-model="loginFormData.password"
                    clearable
                ></el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="handleLogin">登录</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script>
export default {
    name: "LoginView",
    data: function () {
        return {
            loginFormData: {
                userName: "",
                password: "",
            },

            //添加输入校验规则
            rules: {
                userName: [
                    {
                        required: true,
                        message: "请输入用户名",
                        trigger: "blur",
                    },
                    {
                        min: 3,
                        max: 16,
                        message: "用户名长度3-16个字符",
                        trigger: "blur",
                    },
                ],

                password: [
                    {
                        required: true,
                        message: "请输入密码",
                        trigger: "blur",
                    },
                    {
                        min: 3,
                        max: 16,
                        message: "密码长度3-16个字符",
                        trigger: "blur",
                    },
                ],
            },
        };
    },

    methods: {
        handleLogin() {
            //添加输入校验
            this.$refs.loginForm.validate((valid) => {
                //验证输入信息,如果有没通过的,就不执行后续的登录逻辑
                if (!valid) return;

                //进行登录操作,将用户输入的信息传递给login方法
                this.$store
                    .dispatch("user/login", this.loginFormData)
                    .then(() => {
                        //登录成功后的处理流程
                        //设置重定向路径,如果有目标路由,则将登录成功后的页面重定向到目标页面
                        //否则跳转到首页
                        const redirect = this.$route.query.redirect || "/";

                        //跳转到重定向路由页面
                        this.$router.replace(redirect);
                    })
                    .catch(() => {
                        // this.$message是element-ui的消息通知组件
                        this.$message.error("登录失败,请重试");
                    });
            });
        },
    },
};
</script>

<style scoped>
.login {
    max-width: 400px;
    margin: 60px auto;
    padding: 20px;
}

.login h1 {
    text-align: center;
    margin-bottom: 20px;
}

.login .el-input {
    margin-bottom: 5px;
}

.login .el-button {
    width: 100%;
}
</style>
