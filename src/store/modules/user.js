export default {
    namespaced: true,

    state: {
        token: localStorage.getItem("token") || "",
        userInfo: {
            userName: localStorage.getItem("userName") || "",
        },
    },

    mutations: {
        //设置token
        SET_TOKEN(state, token) {
            state.token = token;
            localStorage.setItem("token", token);
        },

        //设置用户信息
        SET_USERINFO(state, userInfo) {
            state.userInfo.userName = userInfo.userName;
            localStorage.setItem("userName", userInfo.userName);
        },

        //清除登录信息
        CLEAR_LOGIN(state) {
            state.token = "";
            state.userInfo.userName = "";
            localStorage.removeItem("token");
            localStorage.removeItem("userName");
        },
    },

    actions: {
        //登录操作
        login(context, userInfo) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    context.commit("SET_TOKEN", "fake-token-" + Date.now());
                    context.commit("SET_USERINFO", userInfo);
                    resolve(true);
                }, 1000);
            });
        },

        //退出登录操作
        logout({ commit }) {
            commit("CLEAR_LOGIN");
        },
    },

    getters: {
        //是否登录状态
        isLoggedIn(state) {
            return !!state.token;
        },

        //用户名
        userName(state) {
            return state.userInfo.userName;
        },
    },
};
