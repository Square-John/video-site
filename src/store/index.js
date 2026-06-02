import Vue from "vue";
import Vuex from "vuex";
import user from "./modules/user";
import video from './modules/video';

Vue.use(Vuex);

const store = new Vuex.Store({
    modules: {
        user,
        video,
    },
});

export default store;
