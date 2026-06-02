//创建两个常量,作为localStorage的字段
const FAVORITES = 'favorites';
const HISTORY = 'history';
const MAX_HISTORY = 50;

export default {
    namespaced: true,

    state: {
        favorites: JSON.parse(localStorage.getItem(FAVORITES)) || [],
        history: JSON.parse(localStorage.getItem(HISTORY)) || [],
    },

    mutations: {
        //添加收藏
        ADD_FAVORITES(state, video) {
            //判断是否收藏过,
            // 如果没有收藏过才收藏
            if (!state.favorites.find(item => item.id === video.id)) {
                //将本次收藏放到收藏记录最前面
                state.favorites.unshift(video);

                // 将收藏记录保存到本地
                localStorage.setItem(FAVORITES, JSON.stringify(state.favorites));

            }
        },

        //取消收藏
        REMOVE_FAVORITES(state, id) {
            //删除相应的收藏记录
            state.favorites = state.favorites.filter(
                item =>
                    item.id !== id
            );

            // 将收藏记录保存到本地
            const favoritesStr = JSON.stringify(state.favorites);
            localStorage.setItem(FAVORITES, favoritesStr);
        },

        //添加历史记录
        ADD_HISTORY(state, video) {
            // 1. 移除旧的重复记录（如果存在）
            state.history = state.history.filter(item => item.id !== video.id)
            // 2. 添加到最前面（最新的在最前面）
            state.history.unshift(video)
            // 3. 限制最多 50 条
            if (state.history.length > MAX_HISTORY) {
                state.history.pop()
            }
            // 4. 同步 localStorage
            localStorage.setItem(HISTORY, JSON.stringify(state.history))
        },
    },

    getters: {
        //判断视频是否已经被收藏
        isFavorited: function (state) {
            return id => {
                return state.favorites.some(
                    item => item.id === id
                )
            };
        },
    },

};