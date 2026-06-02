<template>
    <div class="home">
        <!-- 分类筛选按钮 -->
        <div class="category-bar">
            <el-button
                v-for="cat in categorys"
                :key="cat"
                :type="activeCategory === cat ? 'primary' : 'default'"
                size="small"
                @click="activeCategory = cat"
            >
                {{ cat }}
            </el-button>
        </div>

        <!-- 视频列表 -->
        <el-row :gutter="16">
            <el-col v-for="video in filteredVideos" :key="video.id" :span="4">
                <VideoCard :video="video"></VideoCard>
            </el-col>
        </el-row>
    </div>
</template>

<script>
import axios from "axios";
import VideoCard from "../components/VideoCard.vue";

export default {
    name: "HomeView",

    components: {
        VideoCard,
    },

    data() {
        return {
            //所有视频信息
            allVideos: [],

            //当前视频所属分类分类
            activeCategory: "全部",
        };
    },

    //组件挂载阶段载入视频数据
    mounted() {
        this.fetchVideos();
    },

    methods: {
        fetchVideos() {
            axios
                .get("/data/videos.json")
                .then((response) => {
                    this.allVideos = response.data;
                })
                .catch((error) => {
                    console.error(`获取视频失败: ${error}`);
                });
        },
    },

    computed: {
        //视频分类(去重)
        categorys() {
            const cats = this.allVideos.map((video) => video.category);
            return ["全部", ...new Set(cats)];
        },

        //根据分类筛选后的视频列表
        filteredVideos() {
            if (this.activeCategory === "全部") {
                return this.allVideos;
            }

            return this.allVideos.filter(
                (video) => video.category === this.activeCategory
            );
        },
    },
};
</script>

<style scoped>
.home {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

.category-bar {
    margin-bottom: 20px;
}

.category-bar .el-button {
    margin-right: 10px;
    margin-bottom: 10px;
}
</style>
