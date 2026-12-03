<template>
  <div class="fixed bottom-20 left-4 h-52 pointer-events-none z-10">
    <!-- 评论列表容器 -->
    <div class="relative h-full overflow-hidden">
      <!-- 评论列表 -->
      <div class="h-full overflow-hidden">
        <TransitionGroup name="comment-slide" tag="div" class="space-y-0.5">
          <div
            v-for="comment in visibleComments"
            :key="comment.id"
            class="comment-item flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5 mx-1 w-fit whitespace-nowrap"
          >
            <span class="text-white font-medium text-xs">{{ comment.username }}</span>
            <span class="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-[9px] px-1 py-0 rounded-full font-bold leading-none flex-shrink-0">{{ comment.level || 'Lv.1' }}</span>
            <span class="text-white/60 text-xs">:</span>
            <span class="text-white text-xs">{{ comment.content }}</span>
          </div>
        </TransitionGroup>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useLiveroomStore } from '~/stores/liveroom'

const store = useLiveroomStore()

// 显示的评论（最多显示8条）
const visibleComments = computed(() => {
  return store.comments.slice(-8)
})

// 按配置的速度生成随机评论
let commentTimer: NodeJS.Timeout | null = null

const clearCommentTimer = () => {
  if (commentTimer) {
    clearTimeout(commentTimer)
    commentTimer = null
  }
}

const scheduleNextComment = () => {
  clearCommentTimer()
  if (!store.isLive || !store.config.commentsEnabled) return

  const delay = 9000 - store.config.commentSpeed * 800 + Math.random() * 1000
  commentTimer = setTimeout(() => {
    store.generateRandomComment()
    scheduleNextComment()
  }, delay)
}

watch(
  () => [store.isLive, store.config.commentsEnabled, store.config.commentSpeed],
  scheduleNextComment,
  { immediate: true }
)

onUnmounted(clearCommentTimer)
</script>

<style scoped>
/* 评论滑入动画 */
.comment-slide-enter-active {
  transition: all 0.4s ease;
}

.comment-slide-leave-active {
  transition: all 0.3s ease;
}

.comment-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.comment-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.comment-slide-move {
  transition: transform 0.4s ease;
}

/* 评论项样式 */
.comment-item {
  transition: all 0.3s ease;
  animation: fadeInUp 0.5s ease-out;
}

.comment-item:hover {
  background: rgba(0, 0, 0, 0.6);
  transform: translateX(-3px) scale(1.02);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* 等级标识动画 */
.comment-item span[class*="bg-gradient"] {
  animation: pulse 2s infinite;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>