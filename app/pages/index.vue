<template>
  <div class="min-h-screen bg-[#00B140] relative overflow-hidden">
    
    <!-- 主播信息 - 左上角 -->
    <StreamerInfo />
    
    <!-- 在线人数和热度 - 右上角 -->
    <OnlineCount />
    
    <!-- 礼物列表 - 右侧中上部 -->
    <GiftList />
    
    <!-- 评论列表 - 右下角 -->
    <CommentList />
    
    <!-- 点赞特效 - 右下角点赞按钮上方 -->
    <LikeEffects />
    
    <!-- 礼物特效 - 屏幕中央 -->
    <GiftEffects />
    
    <!-- 控制面板 - 屏幕中间 -->
    <ControlPanel />
  </div>
</template>

<script setup lang="ts">
import { useLiveroomStore } from '~/stores/liveroom'

// 使用直播间状态管理
const store = useLiveroomStore()

// 页面元数据
useHead({
  title: '抖音直播模拟器',
  meta: [
    { name: 'description', content: '体验真实的抖音直播互动环境' }
  ]
})

// 确保直播状态为开启
onMounted(() => {
  store.startLive()
})
</script>