<template>
  <div class="fixed top-4 right-4 z-20 flex flex-col items-end space-y-2">
    <!-- 粉丝数 -->
    <div class="flex items-center space-x-2 bg-black/30 backdrop-blur-sm rounded-full px-3 py-2">
      <Icon name="lucide:users" class="w-4 h-4 text-white/80" />
      <span class="text-white text-sm font-medium">{{ formatNumber(store.fans) }}</span>
    </div>

    <!-- 点赞量 -->
    <div class="flex items-center space-x-2 bg-black/30 backdrop-blur-sm rounded-full px-3 h-5">
      <Icon name="lucide:heart" class="w-3.5 h-3.5 text-red-400" />
      <span class="text-white text-sm font-medium">{{ formatNumber(store.likeCount) }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLiveroomStore } from '~/stores/liveroom'

const store = useLiveroomStore()

const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w'
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}
</script>

<style scoped>
/* 简洁样式 */
</style>
