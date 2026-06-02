<template>
    <div class="video-card">
        <!-- 使用router-link包裹整个卡片内容,使得能够点击这个卡片跳转到指定的详情页 -->
        <router-link :to="`/video/${video.id}`" class="card-link">
            <!-- 封面图片区域 -->
            <div class="cover">
                <!-- 封面图片 -->
                <img :src="video.cover" :alt="video.title" />

                <!-- 视频时长 -->
                <span class="duration">{{ video.duration }}</span>
            </div>

            <!-- 视频信息区域 -->
            <div class="video-info">
                <!-- 视频标题 -->
                <h3 class="title">{{ video.title }}</h3>

                <!-- 视频播放次数统计 -->
                <span class="views">{{ video.views }} 次播放</span>
            </div>
        </router-link>
    </div>
</template>

<script>
export default {
    name: "VideoCard",
    props: {
        video: {
            type: Object, //声明video类型
            required: true, //必须的字段
        },
    },
};
</script>

<style scoped>
.video-card {
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    transition: transform 0.2s;
}

.video-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.card-link {
    text-decoration: none;
    color: inherit;
}

.cover {
    position: relative;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
}

.cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.duration {
    position: absolute;
    bottom: 4px;
    right: 4px;
    background: rgba(0, 0, 0, 0.75);
    color: #fff;
    padding: 2px 6px;
    border-radius: 4px;
    font-size: 12px;
}

.video-info {
    padding: 10px;
}

.title {
    font-size: 14px;
    margin: 0 0 6px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.views {
    font-size: 12px;
    color: #999;
}
</style>
