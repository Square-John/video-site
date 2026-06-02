<template>
    <!--
            v-if="video"：只有当 video 有值时才渲染
            初始 video 为 null，条件为 false，页面空白
            数据加载后 video 变成对象，条件为 true，页面显示
            这是为了防止在数据加载前访问 video.title 等属性而报错
        -->
    <div class="video-page" v-if="video">
        <div class="player-wrapper">
            <!--
                    HTML5 原生视频播放器
                    :src="video.url"：动态绑定视频地址，值来自 data.video.url
                    controls：显示浏览器默认控制条（播放/暂停/进度条/音量/全屏）
                    autoplay：页面加载后自动播放
                    标签内部的文字：当浏览器不支持 <video> 标签时显示
                -->
            <video :src="video.url" controls class="video-player"></video>
        </div>

        <!-- 视频信息区域 -->
        <div class="video-info">
            <!-- 视频标题和收藏按钮区域 -->
            <div class="video-title-row">
                <!-- 视频标题 -->
                <h1 class="video-title">{{ video.title }}</h1>

                <!-- 在这里添加收藏按钮 -->
                <el-button :type="isFavorited(video.id) ? 'warning' : 'default'" size="small" @click="toggleFavorite">
                    {{ isFavorited(video.id) ? '取消收藏' : '收藏' }}
                </el-button>
            </div>

            <!-- 视频信息:播放次数\时长\分类 -->
            <div class="video-meta-info">
                <span>{{ video.views }} 次播放</span>
                <span>{{ video.duration }}</span>
                <span>{{ video.category }}</span>
            </div>

            <!-- 视频简介 -->
            <p class="video-desc">{{ video.description }}</p>
        </div>

    </div>
</template>

<script>
    import axios from "axios";
    import { mapGetters, mapMutations } from 'vuex';

    export default {
        name: "VideoView",

        data() {
            return {
                // 视频对象,保存需要播放的视频的信息,初始为null
                video: null,
            };
        },

        mounted() {
            //组件挂载后获取视频数据
            this.fetchVideo();
        },
        methods: {
            // 在 methods 中定义 fetchVideo 方法。这个方法做四件事：
            // ① 从路由获取视频 ID；
            // ② 请求 JSON 数据；
            // ③ 查找匹配的视频；
            // ④ 根据结果更新数据或跳转。
            fetchVideo() {
                //获取路由参数,也就是视频id,用于后面获取视频链接
                const videoID = Number(this.$route.params.id);

                //发送axios请求获取视频信息,获取到的是整个json文件里面的所有视频信息
                axios
                    .get("/data/videos.json")
                    .then((result) => {
                        //获取videoID匹配的视频信息
                        const found = result.data.find((item) => {
                            return item.id === videoID;
                        });

                        // 如果找到对应的视频,则found就是这个视频的信息对象,非空则为true,执行下面这个分支
                        if (found) {
                            this.video = found;

                            //将视频添加到历史播放记录中
                            this.ADD_HISTORY(found);

                            // 如果找不到,则返回首页,不留任何历史记录
                        } else {
                            this.$router.replace("/");
                        }
                    })
                    .catch((error) => {
                        console.error(`视频加载失败: ${error}`);
                    });
            },

            ...mapMutations(
                'video',
                [
                    'ADD_FAVORITES',
                    'REMOVE_FAVORITES',
                    'ADD_HISTORY',
                ],
            ),

            //切换收藏状态
            toggleFavorite() {
                if (this.isFavorited(this.video.id)) {
                    this.REMOVE_FAVORITES(this.video.id);
                    this.$message.warning('已取消收藏');
                } else {
                    this.ADD_FAVORITES(this.video);
                    this.$message.success('收藏成功');

                }
            },
        },

        computed: {
            ...mapGetters(
                'video',
                [
                    'isFavorited',
                ],
            ),

        },
    };
</script>

<style scoped>
    .video-page {
        max-width: 50vw;
        /* 最大宽度 50%的屏幕宽度，宽屏上内容不会无限拉宽 */

        margin: 0 auto;
        /* 上下 0，左右 auto → 自动水平居中 */

        padding: 20px;
        /* 内边距 20px，让内容不贴浏览器边缘 */
    }

    .player-wrapper {
        width: 100%;
        /* 宽度充满整个父容器 */

        background: #000;
        /* 黑色背景 */

        border-radius: 3px;
        /* 圆角 3px */

        overflow: hidden;

        aspect-ratio: 16 / 9;
        /* ✅ 放在这里 */
    }

    .video-player {
        width: 100%;
        /* 宽度充满整个父容器 */

        height: 100%;
        /* 填满父容器 */

        display: block;
        /* 将 video 默认的 inline 改为 block，消除底部 3px 空隙 */

        object-fit: cover;
        /* 保持比例，裁剪多余部分 */
    }

    .video-info {
        margin-top: 16px;
        /* 上方和播放器之间留 16px 间距 */
    }

    .video-title {
        font-size: 18px;
        /* 标题字号 18px，醒目突出 */

        margin: 0 0 12px 0;
        /* 上 0 右 0 下 12px 左 0，和下方元信息分隔 */
    }

    /* ==================== 标题行（标题 + 收藏按钮） ==================== */
    .video-title-row {
        display: flex;
        /* Flex 布局，让标题和按钮水平排列 */
        align-items: center;
        /* 垂直居中对齐 */
        gap: 12px;
        /* 标题和按钮之间的间距 */
        margin-bottom: 12px;
        /* 和下方元信息分隔 */
    }

    /* 标题在行内占据剩余空间 */
    .video-title-row .video-title {
        margin: 0;
        /* 去掉原有的外边距，因为父容器已有 margin-bottom */
        flex: 1;
        /* 占据剩余空间，把按钮推到右侧 */
    }

    .video-meta-info {
        display: flex;
        /* Flex 布局，让三个 span 水平排列 */

        gap: 24px;
        /* 每个子元素之间间距 24px，不用单独设 margin */

        color: #828282;
        /* 浅灰色文字，不抢标题的视觉权重 */

        font-size: 14px;
        /* 小字号 14px，比正文小 */

        margin-bottom: 14px;
        /* 下方和简介之间留 14px 间距 */
    }

    .video-desc {
        font-size: 14px;
        /* 正文字号 14px */

        line-height: 1.5;
        /* 行高 1.5 倍，多行文字更易读 */

        color: #373737;
        /* 深灰色文字，比纯黑 #000 更柔和 */

        background: #f9f9f9be;
        /* 浅灰色背景，让简介区域视觉上独立 */

        padding: 10px 0;
        /* 内边距 上写10px，文字不贴边;左右0,贴边 */

        text-indent: 2em;
        /* 设置首行缩进2字符 */

        border-radius: 8px;
        /* 圆角 8px，和其他元素风格统一 */
    }

</style>
