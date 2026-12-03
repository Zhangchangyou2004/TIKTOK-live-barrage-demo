<template>
  <div class="fixed bottom-80 left-4 w-80 h-30 z-10 origin-left scale-[0.8]">
    <!-- 礼物列表容器 -->
    <div class="relative h-full overflow-hidden">
      <!-- 礼物消息列表 -->
      <div class="h-full overflow-hidden">
        <TransitionGroup name="gift-slide" tag="div" class="space-y-1">
          <div
            v-for="gift in visibleGifts"
            :key="gift.id"
            class="gift-item flex items-center space-x-2 bg-gradient-to-r from-purple-600/80 to-pink-600/80 backdrop-blur-sm rounded-full px-3 py-2 mx-1 max-w-fit border border-white/20"
          >
            <!-- 用户头像 -->
            <img 
              :src="gift.userAvatar" 
              :alt="gift.username"
              class="w-7 h-7 rounded-full border border-white/40"
            >
            
            <!-- 礼物信息 -->
            <div class="flex items-center space-x-2">
              <span class="text-white font-medium text-sm">{{ gift.username }}</span>
              <span class="text-white/90 text-xs">送出</span>
              <span class="text-lg">{{ gift.giftIcon }}</span>
              <span class="text-yellow-300 font-bold text-sm">{{ gift.giftName }}</span>
              <span v-if="gift.count > 1" class="text-white font-bold text-sm">x{{ gift.count }}</span>
            </div>
            
            <!-- 礼物价值 -->
            <div class="flex items-center space-x-1">
              <Icon name="lucide:heart" class="w-4 h-4 text-red-400" />
              <span class="text-yellow-300 font-bold text-sm">{{ gift.value }}</span>
            </div>
          </div>
        </TransitionGroup>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { useLiveroomStore } from '~/stores/liveroom'

const store = useLiveroomStore()

// 礼物数据
const gifts = ref<any[]>([])
const maxVisibleGifts = 3

// 礼物池
const giftPool = [
  { name: '玫瑰花', icon: '🌹', value: 1 },
  { name: '棒棒糖', icon: '🍭', value: 5 },
  { name: '咖啡', icon: '☕', value: 10 },
  { name: '蛋糕', icon: '🎂', value: 20 },
  { name: '钻石', icon: '💎', value: 50 },
  { name: '跑车', icon: '🏎️', value: 100 },
  { name: '城堡', icon: '🏰', value: 500 },
  { name: '火箭', icon: '🚀', value: 1000 }
]

// 用户池（英文昵称，增加数量，其余不变）
const userPool = [
  { name: 'Alice', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face' },
  { name: 'Bob', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face' },
  { name: 'Cindy', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face' },
  { name: 'David', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face' },
  { name: 'Ella', avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=50&h=50&fit=crop&crop=face' },
  { name: 'Fiona', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&crop=face' },
  { name: 'Grace', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=50&h=50&fit=crop&crop=face' },
  { name: 'Hazel', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=50&h=50&fit=crop&crop=face' },
  { name: 'Ian', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face' },
  { name: 'Julia', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face' },
  { name: 'Kevin', avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=50&h=50&fit=crop&crop=face' },
  { name: 'Luna', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=50&h=50&fit=crop&crop=face' },
  { name: 'Mike', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=50&h=50&fit=crop&crop=face' },
  { name: 'Nora', avatar: 'https://images.unsplash.com/photo-1542103749-8ef59b94f47e?w=50&h=50&fit=crop&crop=face' },
  { name: 'Oscar', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=50&h=50&fit=crop&crop=face' },
  { name: 'Penny', avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=50&h=50&fit=crop&crop=face' }
]

// 显示的礼物列表（直接使用gifts数组，控制其长度）
const visibleGifts = computed(() => {
  return gifts.value
})

// 生成随机礼物
const generateGift = () => {
  const user = userPool[Math.floor(Math.random() * userPool.length)]
  const gift = giftPool[Math.floor(Math.random() * giftPool.length)]
  const count = Math.floor(Math.random() * 5) + 1 // 1-5个
  
  const newGift = {
    id: Date.now().toString() + Math.random(),
    username: user?.name,
    userAvatar: user?.avatar,
    giftName: gift?.name,
    giftIcon: gift?.icon,
    value: (gift?.value as number) * count,
    count: count,
    timestamp: Date.now()
  }
  
  gifts.value.push(newGift)
  
  // 保持列表长度不超过最大显示数量，确保正确的滚动效果
  if (gifts.value.length > maxVisibleGifts) {
    gifts.value.shift() // 移除最旧的礼物
  }
}

// 定时器
let giftTimer: NodeJS.Timeout | null = null

const clearGiftTimer = () => {
  if (giftTimer) {
    clearTimeout(giftTimer)
    giftTimer = null
  }
}

const scheduleNextGift = () => {
  clearGiftTimer()
  if (!store.config.giftEnabled) return

  const delay = 5000 - store.config.giftSpeed * 400 + Math.random() * 1000
  giftTimer = setTimeout(() => {
    generateGift()
    scheduleNextGift()
  }, delay)
}

watch(
  () => [store.config.giftEnabled, store.config.giftSpeed],
  scheduleNextGift,
  { immediate: true }
)

watch(
  () => store.clearCount,
  () => {
    gifts.value = []
  }
)

onUnmounted(clearGiftTimer)
</script>

<style scoped>
/* 礼物滑入动画 */
.gift-slide-enter-active {
  transition: all 0.6s ease-out;
}

.gift-slide-leave-active {
  transition: all 0.4s ease-in;
}

.gift-slide-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.8);
}

.gift-slide-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(0.8);
}

.gift-slide-move {
  transition: transform 0.4s ease;
}

.gift-slide-move {
  transition: transform 0.5s ease;
}

/* 礼物项动画 */
.gift-item {
  animation: giftGlow 3s ease-in-out infinite alternate;
  transition: all 0.3s ease;
}

@keyframes giftGlow {
  0% {
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.4), 0 0 15px rgba(147, 51, 234, 0.3);
  }
  100% {
    box-shadow: 0 0 25px rgba(255, 255, 255, 0.6), 0 0 40px rgba(147, 51, 234, 0.5), 0 0 60px rgba(236, 72, 153, 0.3);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-100px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 悬停效果 */
.gift-item:hover {
  transform: scale(1.05) translateX(-5px);
  background: linear-gradient(135deg, rgba(147, 51, 234, 0.9), rgba(236, 72, 153, 0.9));
}

/* 头像旋转效果 */
.gift-item img:first-child {
  transition: transform 0.3s ease;
}

.gift-item:hover img:first-child {
  transform: rotate(360deg) scale(1.1);
}

/* 礼物图标闪烁效果 */
.gift-item img:not(:first-child) {
  animation: sparkle 1.5s ease-in-out infinite;
}

@keyframes sparkle {
  0%, 100% {
    transform: scale(1);
    filter: brightness(1);
  }
  50% {
    transform: scale(1.2);
    filter: brightness(1.5);
  }
}
</style>
