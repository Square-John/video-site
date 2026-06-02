<template>
    <div class="user-page">
        <!-- 标题 -->
        <h2 class="title">个人中心</h2>

        <!-- 我的收藏区域 -->
        <div class="section">
            <h3>我的收藏</h3>

            <!-- 如果没有收藏内容则显示这个 -->
            <div class="empty" v-if="favorites.length === 0">
                暂无收藏内容
            </div>

            <!-- 如果有收藏列表,则像首页一样使用栅格布局显示 -->
            <el-row :gutter="20" v-else>
                <el-col v-for="favorite in favorites" :span="6" :key="favorite.id">
                    <VideoCard :video="favorite"></VideoCard>
                </el-col>
            </el-row>
        </div>

        <!-- 我的历史区域 -->
        <div class="section">
            <h3>播放历史</h3>

            <!-- 如果没有播放历史则显示这个 -->
            <div class="empty" v-if="history.length === 0">
                你还没有播放过任何内容呢
            </div>

            <!-- 如果有播放历史,则像首页一样使用栅格布局显示 -->
            <el-row :gutter="20" v-else>
                <el-col v-for="playHistory in history" :span="6" :key="playHistory.id">
                    <VideoCard :video="playHistory"></VideoCard>
                </el-col>
            </el-row>
        </div>

    </div>

</template>

<script>
    // 引入mapState
    import { mapState } from 'vuex';
    import VideoCard from '@/components/VideoCard.vue';

    export default {
        name: "UserView",

        components: {
            VideoCard,
        },

        computed: {
            ...mapState(
                //从video模块引入数据
                'video',

                //引入favorites和history
                [
                    'favorites',
                    'history',
                ]
            ),
        },

    };
</script>

<style scoped>

    /* ==================== 页面整体容器 ==================== */
    .user-page {
        max-width: 1200px;
        /* 最大宽度 1200px，宽屏上内容不会无限拉宽 */
        margin: 0 auto;
        /* 上下 0，左右 auto → 自动水平居中 */
        padding: 20px;
        /* 内边距 20px，让内容不贴浏览器边缘 */
    }

    /* ==================== 区域容器（收藏/历史） ==================== */
    .section {
        margin-bottom: 30px;
        /* 每个区域下方留 30px 间距，和下一个区域分隔 */
    }

    /* ==================== 区域标题 ==================== */
    .section h3 {
        margin-bottom: 15px;
        /* 标题下方留 15px 间距，和内容分隔 */
        font-size: 18px;
        /* 标题字号 18px */
    }

    /* ==================== 空状态提示 ==================== */
    .empty {
        color: #999;
        /* 浅灰色文字 */
        font-size: 14px;
        /* 字号 14px */
        padding: 20px;
        /* 内边距 20px */
        text-align: center;
        /* 文字居中 */
    }

</style>
