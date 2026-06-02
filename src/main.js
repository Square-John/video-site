//1.导入必要的包
import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

//导入element-ui
import ElementUI from "element-ui";
//导入element-ui的css文件
import "element-ui/lib/theme-chalk/index.css";

//使用element-ui
Vue.use(ElementUI);

//2.创建Vue根实例
new Vue({
    router,
    store,
    render: (h) => h(App),
}).$mount("#app");
