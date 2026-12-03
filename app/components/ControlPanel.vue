<template>
  <div class="fixed inset-0 z-30 flex items-center justify-center pointer-events-none">
    <div class="pointer-events-auto w-80 max-h-[90vh] overflow-y-auto rounded-2xl bg-black/60 backdrop-blur-md text-white px-4 py-3 space-y-3 shadow-xl">
      <div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium">弹幕</span>
          <button
            class="relative w-9 h-5 rounded-full transition-colors"
            :class="store.config.commentsEnabled ? 'bg-green-500' : 'bg-white/20'"
            @click="store.config.commentsEnabled = !store.config.commentsEnabled"
          >
            <span
              class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform"
              :class="store.config.commentsEnabled ? 'translate-x-4' : ''"
            ></span>
          </button>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-[10px] text-white/50">慢</span>
          <input
            v-model.number="store.config.commentSpeed"
            type="range"
            min="1"
            max="10"
            class="flex-1 accent-green-500"
          />
          <span class="text-[10px] text-white/50">快</span>
        </div>
      </div>

      <div class="h-px bg-white/10"></div>

      <div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium">礼物</span>
          <button
            class="relative w-9 h-5 rounded-full transition-colors"
            :class="store.config.giftEnabled ? 'bg-green-500' : 'bg-white/20'"
            @click="store.config.giftEnabled = !store.config.giftEnabled"
          >
            <span
              class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform"
              :class="store.config.giftEnabled ? 'translate-x-4' : ''"
            ></span>
          </button>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-[10px] text-white/50">慢</span>
          <input
            v-model.number="store.config.giftSpeed"
            type="range"
            min="1"
            max="10"
            class="flex-1 accent-green-500"
          />
          <span class="text-[10px] text-white/50">快</span>
        </div>
      </div>

      <div class="h-px bg-white/10"></div>

      <div>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xs font-medium">点赞</span>
            <span class="text-xs text-white/70">❤ {{ likesText }}</span>
          </div>
          <button
            class="relative w-9 h-5 rounded-full transition-colors"
            :class="store.config.likeEnabled ? 'bg-green-500' : 'bg-white/20'"
            @click="store.config.likeEnabled = !store.config.likeEnabled"
          >
            <span
              class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform"
              :class="store.config.likeEnabled ? 'translate-x-4' : ''"
            ></span>
          </button>
        </div>
        <div class="flex items-center gap-2 mt-2">
          <span class="text-[10px] text-white/50">慢</span>
          <input
            v-model.number="store.config.likeIntensity"
            type="range"
            min="1"
            max="20"
            class="flex-1 accent-green-500"
          />
          <span class="text-[10px] text-white/50">快</span>
        </div>
        <div class="flex items-center gap-1.5 mt-2">
          <input
            v-model.number="likeTargetInput"
            type="number"
            min="1"
            placeholder="目标"
            class="flex-1 min-w-0 bg-white/10 rounded px-2 py-1 text-xs placeholder-white/40 focus:outline-none"
          />
          <input
            v-model.number="likeSecondsInput"
            type="number"
            min="1"
            placeholder="秒"
            class="w-14 bg-white/10 rounded px-2 py-1 text-xs placeholder-white/40 focus:outline-none"
          />
          <button
            class="px-2.5 py-1 rounded bg-green-500 hover:bg-green-400 text-[11px] font-medium transition-colors"
            @click="startLikeGrowth"
          >
            开始
          </button>
        </div>
        <div class="flex items-center gap-1.5 mt-1.5">
          <input
            v-model.number="likeInstantInput"
            type="number"
            min="0"
            placeholder="一键数量"
            class="flex-1 min-w-0 bg-white/10 rounded px-2 py-1 text-xs placeholder-white/40 focus:outline-none"
          />
          <button
            class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[11px] font-medium transition-colors"
            @click="instantLike"
          >
            一键
          </button>
        </div>
      </div>

      <div class="h-px bg-white/10"></div>

      <div>
        <div class="flex items-center justify-between">
          <span class="text-xs font-medium">粉丝</span>
          <span class="text-xs text-white/70">{{ fansText }}</span>
        </div>
        <div class="flex items-center gap-1.5 mt-2">
          <input
            v-model.number="fanTargetInput"
            type="number"
            min="1"
            placeholder="目标"
            class="flex-1 min-w-0 bg-white/10 rounded px-2 py-1 text-xs placeholder-white/40 focus:outline-none"
          />
          <input
            v-model.number="fanSecondsInput"
            type="number"
            min="1"
            placeholder="秒"
            class="w-14 bg-white/10 rounded px-2 py-1 text-xs placeholder-white/40 focus:outline-none"
          />
          <button
            class="px-2.5 py-1 rounded bg-green-500 hover:bg-green-400 text-[11px] font-medium transition-colors"
            @click="startFanGrowth"
          >
            开始
          </button>
        </div>
        <div class="flex items-center gap-1.5 mt-1.5">
          <input
            v-model.number="fanInstantInput"
            type="number"
            min="0"
            placeholder="一键数量"
            class="flex-1 min-w-0 bg-white/10 rounded px-2 py-1 text-xs placeholder-white/40 focus:outline-none"
          />
          <button
            class="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[11px] font-medium transition-colors"
            @click="instantFans"
          >
            一键
          </button>
        </div>
      </div>

      <div class="h-px bg-white/10"></div>

      <button
        class="w-full py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs transition-colors"
        @click="store.clearScreen()"
      >
        清屏
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLiveroomStore } from '~/stores/liveroom'

const store = useLiveroomStore()

const fanTargetInput = ref(5000)
const fanSecondsInput = ref(60)
const fanInstantInput = ref(10000)
const likeTargetInput = ref(10000)
const likeSecondsInput = ref(60)
const likeInstantInput = ref(10000)

const formatNum = (n: number) => {
  if (n >= 10000) return (n / 10000).toFixed(1) + 'w'
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
  return n.toString()
}

const likesText = computed(() => formatNum(store.likeCount))
const fansText = computed(() => formatNum(store.fans))

const startFanGrowth = () => {
  store.setFanTarget(fanTargetInput.value, fanSecondsInput.value)
}

const instantFans = () => {
  store.setFans(fanInstantInput.value)
}

const startLikeGrowth = () => {
  store.setLikeTarget(likeTargetInput.value, likeSecondsInput.value)
}

const instantLike = () => {
  store.setLikeCount(likeInstantInput.value)
}

watch(
  () => [store.isLive, store.config.likeEnabled],
  () => {
    if (store.isLive && store.config.likeEnabled) {
      store.startLikeGeneration()
    } else {
      store.stopLikeGeneration()
    }
  },
  { immediate: true }
)

watch(
  () => store.config.likeIntensity,
  () => {
    if (store.isLive && store.config.likeEnabled) {
      store.startLikeGeneration()
    }
  }
)
</script>
