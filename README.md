# 抖音直播间 · 绿幕演示（Reneo 3D 眼镜带货模拟器）

一个基于 Nuxt 4 的纯前端直播间 UI 模拟器，专为**绿幕合成 / 带货演示**场景定制。没有任何后端和真实接口，所有弹幕、礼物、点赞、粉丝数据均为本地模拟。

## ✨ 功能一览

### 直播画面
- **纯色绿幕舞台**：`#00B140`（标准绿幕绿，便于后期抠像合成）
- **主播信息卡**（左上）：头像、名称「Reneo 3D眼镜带货」、简介、认证标识、关注按钮、标签
- **右上角数据**：粉丝数 + 点赞量，实时联动控制台

### 互动效果
- **单行弹幕**：`昵称 ｜ Lv.x ｜ ：内容`，按抖音真实版式排布
  - 内置 890 条 AR / 3D 眼镜带货风格评论 + 210 个英文昵称，随机组合
  - 自动滚动生成，可在控制台调节频率或关闭
- **礼物消息**：左侧滚动礼物条（送礼人 + 礼物图标 + 数量 + 价值）
- **点赞飘心**：爱心、音符、星星、花朵四种图标飘浮动画，频率可调

### 中央控制台
| 模块 | 操作 |
| --- | --- |
| 弹幕 | 开关 + 生成速度（1–10） |
| 礼物 | 开关 + 生成速度（1–10） |
| 点赞 | 开关 + 飘心速度（1–20 个/秒）<br>目标点赞量 + 秒数 → 随机渐涨按时到达<br>一键数量 → 瞬间设置 |
| 粉丝 | 目标粉丝数 + 秒数 → 随机渐涨按时到达<br>一键数量 → 瞬间设置 |
| 清屏 | 清空弹幕、礼物消息、礼物/点赞特效，粉丝归零 |

粉丝与点赞均从 **0** 开始，涨粉/涨赞由控制台驱动，随机涨幅但保证在设定时间内到达目标。

## 🚀 快速开始

环境要求：Node.js 20+，pnpm（或 npm）

```bash
pnpm install
pnpm dev
```

访问 http://localhost:3000

构建生产版本：

```bash
pnpm build
```

## ⚙️ 数据与配置

| 内容 | 位置 |
| --- | --- |
| 弹幕文案池（890 条） | `stores/liveroom.ts` → `commentPool` |
| 弹幕用户名池（210 个） | `stores/liveroom.ts` → `usernamePool` |
| 礼物种类 | `app/components/GiftList.vue` → `giftPool` |
| 礼物发送者 | `app/components/GiftList.vue` → `userPool` |
| 主播名称 / 简介 / 标签 | `app/components/StreamerInfo.vue` → `streamerInfo` |
| 默认开关与速度 | `stores/liveroom.ts` → `config` |

速度与涨数逻辑均在 `stores/liveroom.ts` 中实现，控制台组件为 `app/components/ControlPanel.vue`。

## 🛠️ 技术栈

- **框架**：Nuxt 4
- **UI**：Vue 3 + TypeScript
- **样式**：Tailwind CSS
- **状态管理**：Pinia
- **工具库**：VueUse
- **图标**：Lucide（`@nuxt/icon`）

## 📌 已知说明

- 绿幕区域为纯色背景，**不含人像视频源**，用于外部推流 / 抠像合成
- 所有数据为本地模拟，刷新页面后重置
- `/admin` 为早期静态配置页，**尚未接入 store**，修改不会影响直播间
- `app/components` 下的 `CommentInput.vue`、`LiveControls.vue`、`Navigation.vue` 已从页面移除且无人引用，可按需删除
