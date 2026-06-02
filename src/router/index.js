// 第一步：引入依赖
import Vue from "vue";
import VueRouter from "vue-router";
// eslint-disable-next-line no-unused-vars
import store from "../store"; // 引入 Store，守卫中判断登录状态用

// 第二步：引入页面组件
import HomeView from "../views/HomeView.vue";
import VideoView from "../views/VideoView.vue";
import LoginView from "../views/LoginView.vue";
import UserView from "../views/UserView.vue";

//第三步: 使用VueRouter
Vue.use(VueRouter);

//第四步:创建路由表
const routes = [
    //首页路由规则
    {
        path: "/",
        name: "home",
        component: HomeView,
    },

    //播放页路由规则
    {
        path: "/video/:id",
        name: "video",
        component: VideoView,
    },

    //登录页路由规则
    {
        path: "/login",
        name: "login",
        component: LoginView,
    },

    //用户中心页路由规则
    {
        path: "/user",
        name: "user",
        component: UserView,

        //设置元信息,标记该路由需要进行登录验证
        meta: { loginAuth: true },
    },
];

//第五步:创建路由实例
const router = new VueRouter({
    //使用history模式
    mode: "history",

    //路由规则数组
    routes,
});

//第六步:设置全局前置守卫(每次跳转前检查登录状态)
router.beforeEach((to, from, next) => {
    //检查页面是否需要登录验证
    const loginAuth = to.matched.some((record) => record.meta.loginAuth);

    //获取登录状态,后期再实现
    const isLoggedIn = !!localStorage.getItem("token");

    if (loginAuth && !isLoggedIn) {
        //如果需要登录,但是没有登录,就跳转登录页面进行登录
        next({
            //跳转到的页面
            name: "login",

            //保存原来打算去的路径,用来后续登录完成后跳转到目标页面
            query: {
                redirect: to.fullPath,
            },
        });
    } else {
        //其他情况都直接放行
        next();
    }
});

//第七步:导出路由模块
export default router;
