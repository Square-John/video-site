<template>
    <div class="navbar">
        <!-- 设置一个水平导航栏,mode=horizontal,然后绑定路由路径动态高亮当前导航按钮,开启路由模式 -->
        <el-menu mode="horizontal" :default-active="$route.path" router>
            <!-- 首页导航 -->
            <el-menu-item class="nav-item" index="/">首页</el-menu-item>

            <!-- 视频播放页导航 -->
            <el-menu-item class="nav-item" index="/video/1">视频播放页</el-menu-item>

            <!-- 如果没有登录就显示登录页面导航,如果已经登录就显示用户中心导航 -->
            <el-menu-item class="nav-item" index="/login" v-if="!isLoggedIn">登录页</el-menu-item>

            <!-- 如果已经登录则显示个人中心 -->
            <el-menu-item class="nav-item" index="/user" v-else>用户中心</el-menu-item>

            <!-- 登录状态区域 -->
            <template v-if="isLoggedIn">
                <div class="login-status">
                    <span class="username">用户 : {{ userName }}</span>
                    <el-button type="primary" size="small" @click="handleLogout">退出登录</el-button>
                </div>

            </template>

        </el-menu>
    </div>
</template>

<script>
    import { mapGetters, mapActions } from "vuex";

    export default {
        name: "NavBar",
        computed: {
            ...mapGetters("user",
                [
                    "isLoggedIn",
                    'userName',
                ]
            ),
        },

        methods: {
            ...mapActions(
                'user',
                [
                    'logout',
                ],
            ),

            //增加退出登录方法
            handleLogout() {
                this.logout();

                // 返回首页
                this.$router.push('/');
            },
        },
    };
</script>

<style scoped>
    .navbar {
        background: #fff;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        padding: 0 20px;
        user-select: none;
    }

    .nav-item {
        font-size: 18px;
    }

    /* ==================== 用户名 ==================== */
    .username {
        color: #666;
        /* 灰色文字，不抢菜单项的颜色 */
        font-size: 16px;
        /* 字号 14px */
    }

    span.username {
        display: inline-block;
    }

    .login-status {
        float: right;
        margin-top: 16px;
        margin-right: 24px;
    }

    /* ==================== 退出按钮 ==================== */
    .navbar .el-button {
        margin-left: 32px;
        /* 按钮和用户名之间留 8px 间距 */
    }
</style>
