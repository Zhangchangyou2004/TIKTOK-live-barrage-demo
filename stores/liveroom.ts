import { defineStore } from 'pinia'
import type { 
  LikeEffect, 
  GiftEffect, 
  LiveConfig, 
  LikeEffectType,
  LiveroomState 
} from '~/types'

// 评论项类型
export interface CommentItem {
  id: string
  username: string
  content: string
  timestamp: number
  userAvatar: string
  level?: string
}

export const useLiveroomStore = defineStore('liveroom', {
  state: () => ({
    // 直播间配置
    config: {
      streamerName: '美丽主播',
      onlineCount: 1234,
      likeIntensity: 5, // 每秒5个点赞
      giftEnabled: true,
      likeEnabled: true,
      commentsEnabled: true,
      commentSpeed: 5,
      giftSpeed: 5
    } as Omit<LiveConfig, 'danmakuIntensity' | 'aiDanmaku'>,
    
    // 实时数据
    comments: [] as CommentItem[], // 替换弹幕为评论
    likeEffects: [] as LikeEffect[],
    giftEffects: [] as GiftEffect[],
    
    // 控制状态
    isLive: false,
    likeTimer: null as NodeJS.Timeout | null,
    likeCount: 0,
    likeTarget: 0,
    likeDeadline: 0,
    likeGrowTimer: null as NodeJS.Timeout | null,
    clearCount: 0,
    fans: 0,
    fanTarget: 0,
    fanDeadline: 0,
    fanTimer: null as NodeJS.Timeout | null,
    
    // 预设评论池
    commentPool: [
      '这个AR眼镜效果怎么样？', '工厂直发的吗？', '有点贵了啊', '怎么买？',
      'WANT', '1', '111', '11111111',
      'AR画质清晰吗', '3D眼镜戴着重不重', '有没有低价版本', '是源头工厂吗',
      '价格能不能再降点', '想入手，在哪下单', 'WANT这个AR设备', '11111111看着心动',
      '111有人一起拼吗', 'AR玩游戏爽不爽', '3D视角真实吗', '工厂货靠谱吗',
      '太贵了，再等等低价', '怎么买啊，给个链接', 'WANT，想要一台', '1试一下效果',
      '111蹲优惠', 'AR眼镜续航多久', '3D眼镜支持VR模式吗', '工厂直供会不会便宜很多',
      '这个价位感觉贵了', '怎么买，有没有渠道', 'WANT AR眼镜', '11111111看起来不错',
      '111求实测', 'AR看电影体验如何', '3D会不会眩晕', '低价款功能缩水吗',
      '是自家工厂生产的吗', '贵了，对比别家有点高', '怎么买，有没有现货', 'WANT！',
      '1有没有人用过', '111想看实拍', '11111111打算冲', 'AR追踪准不准',
      '3D眼镜佩戴舒服吗', '工厂货质量稳不稳', '期待更低的价格', '贵了，预算不够',
      '怎么买，支持分期吗', 'WANT这个3D眼镜', '1蹲一波低价', '111工厂出货速度快吗',
      '11111111画面会不会糊', 'AR适合追剧吗', '3D立体感强不强', '低价的会不会容易坏',
      '工厂有没有售后', '确实有点贵了', '怎么买，私信发链接', 'WANT AR设备',
      '1来看看测评', '111求对比评测', '11111111心动了', 'AR空间计算怎么样',
      '3D镜片透光好吗', '有没有工厂内部价', '贵了，再观望一下', '怎么买，有没有优惠券',
      'WANT，想试试AR', '1新手好上手吗', '1113D眼镜有散光适配吗', '11111111工厂品质怎么样',
      'AR玩3D游戏绝了', '低价款值得入手吗', '工厂包不包邮', '价格感觉贵了点',
      '怎么买，什么时候上架', 'WANT，等低价', '11111111有没有现货', '111有没有配件礼包',
      'AR眼镜可以连手机吗', '3D眼镜瞳距可调吗', '工厂直发没有中间商', '太贵了，性价比一般',
      '怎么买，求指引', 'WANT，已经加购了', '1看别人玩很羡慕', '111想体验AR实景',
      '11111111画面延迟高吗', '低价版本什么时候出', '工厂质检严格吗', '贵了，希望降价',
      '怎么买，支持七天无理由吗', 'AR建模效果如何', '3D沉浸感怎么样', 'WANT这个新款眼镜',
      '11111111想入手试试', '111有没有老用户说说感受', '1AR眼镜戴久累不累', '工厂货源充足吗',
      '低价款有没有降噪', '价格偏贵，再等等', '怎么买，海外能发吗', '3D眼镜画面偏色吗',
      'AR办公好用吗', 'WANT，蹲工厂活动', '11111111清晰度可以吗', '111对比其他AR怎么样',
      '1工厂会不会偷工减料', '贵了超出预算', '怎么买，小程序下单吗', 'AR看3D大片太棒了',
      '低价款支持手势识别吗', '3D眼镜重量多少克', '工厂有没有保修', 'WANT，想要一台玩玩',
      '11111111有没有人翻车', '111想给朋友买', '1AR空间大屏效果', '贵了，再看看别家',
      '怎么买，有没有团购', '工厂拿货是不是更便宜', 'AR游戏资源多不多', '3D眼镜有没有蓝光防护',
      '低价款续航短吗', 'WANT，等降价通知', '11111111佩戴会不会压鼻梁', '111求实拍视频',
      '1工厂直供靠谱吗', '价格能不能打下来', '怎么买，怎么付款', 'AR导航好用吗',
      '3D画面会不会闪', '有没有工厂批量价', '有点贵，纠结中', 'WANT AR眼镜！',
      '11111111适合学生吗', '111散热怎么样', '1低价款能不能玩3D', '工厂包装怎么样',
      '贵了，希望出平价款', '怎么买，有没有教程', 'AR投屏流畅吗', '3D眼镜支持近视镜片吗',
      'WANT，心动很久了', '11111111信号稳不稳', '111有没有色差', '1工厂有没有现货直发',
      '价格高了，再观望', '怎么买，客服在哪', 'AR手势操作灵敏吗', '3D沉浸感拉满了',
      '低价款是简配版吗', '工厂有没有活动优惠', 'WANT，想体验黑科技', '11111111有没有收纳包',
      '111会不会容易发热', '1贵了，性价比一般', '怎么买，多久发货', 'AR画画好用吗',
      '3D眼镜观影绝了', '工厂货源稳定吗', '期待更低的低价', 'WANT，准备入手',
      '11111111瞳距好调吗', '111AR识别准不准', '1价格有点高啊', '怎么买，能不能试用',
      '低价款支持无线吗', '工厂售后方便吗', 'WANT这个3DAR眼镜', '11111111适合送人吗',
      '111有没有延迟', '1AR能不能看直播', '贵了，预算有限', '怎么买，链接发一下',
      '3D画面细腻吗', '工厂直供省去中间商', '低价款配件齐全吗', 'WANT，蹲一波福利',
      '11111111重量怎么样', '111会不会头晕', '1AR办公投屏好用吗', '贵了，等大促降价',
      '怎么买，有没有分期', 'AR眼镜兼容性怎么样', '3D眼镜续航多久', '工厂品质有保障吗',
      '想要低价版本', 'WANT，种草了', '11111111有没有保护壳', '111对比VR哪个好',
      '1价格偏贵，犹豫', '怎么买，能不能自提', 'AR实景太酷了', '3D画面流畅吗',
      '工厂量大是不是便宜', '贵了，再等等低价', 'WANT，求上车', '11111111清晰度高吗',
      '111手势跟手吗', '1低价款支持AR吗', '怎么买，怎么查物流', 'AR玩游戏延迟低吗',
      '3D眼镜戴着好看吗', 'WANT，工厂货放心吗', '11111111有没有固件更新', '111散光能用吗',
      '1贵了，不值这个价', '工厂发货快不快', '怎么买，有没有团购价', 'AR看地图方便吗',
      '3D立体感真实吗', '低价款有没有麦克风', 'WANT，想要体验', '11111111漏光严重吗',
      '111电池耐用吗', '1工厂有没有质检报告', '价格高了，再看看', '怎么买，支持花呗吗',
      'AR多窗口好用吗', '3D眼镜支持有线吗', '期待工厂低价清仓', 'WANT，已经蹲很久',
      '11111111有没有评测', '111戴久眼酸吗', '1贵了，劝退', '怎么买，什么时候补货',
      '低价款画面会不会糊', 'AR特效很酷', '3D观影氛围感拉满', '工厂能不能定制',
      'WANT，想入手试试', '11111111有没有赠品', '111信号稳定吗', '1价格能不能谈低一点',
      '怎么买，有没有说明书', 'AR识别物体准吗', '3D镜片质量怎么样', '低价款够用吗',
      'WANT，黑科技爱了', '11111111会不会压眼眶', '111工厂直发划算吗', '1贵了，再等等活动',
      '怎么买，私信渠道', 'AR联机游戏好玩吗', '3D眼镜收纳方便吗', '工厂货源靠谱吗',
      '想要更低价格', 'WANT，冲了', '11111111有没有漏光', '111续航够用一天吗',
      '1价格偏高啊', '怎么买，现货吗', 'AR大屏看剧舒服', '3D会不会容易眩晕',
      '工厂有没有质保', '低价款性价比高吗', 'WANT，求实测反馈', '11111111重量轻吗',
      '111手势识别怎么样', '1贵了，超出预算', '怎么买，能不能退换', 'AR上课学习好用吗',
      '3D画面色彩好吗', 'WANT，工厂货性价比', '11111111支持手机直连吗', '111有没有频闪',
      '1期待低价上新', '怎么买，求链接', 'AR空间感很强', '3D眼镜颜值不错',
      '工厂有没有折扣活动', '贵了，再观望', 'WANT，想要一台', '11111111散热好不好',
      '111配件多吗', '1低价款能不能3D观影', '怎么买，多久到货', 'AR创意玩法多吗',
      '3D眼镜视野大吗', '工厂大批量拿货价低', 'WANT，蹲低价福利', '11111111有没有差评',
      '111瞳距范围多少', '1价格有点接受不了', '怎么买，有没有优惠码', 'AR导航出门方便',
      '3D画质清晰细腻', '低价款适合新手', 'WANT，AR太吸引人了', '11111111有没有耳机',
      '111工厂发货包装严实吗', '1贵了，等降价再买', '怎么买，联系谁', 'AR画画建模好用吗',
      '3D眼镜支持PC串流吗', '工厂直供没有溢价', '想要更低价格', 'WANT，种草很久',
      '11111111会不会发热严重', '111有没有护眼模式', '1价格偏高，纠结', '怎么买，有没有发票',
      'AR画面无畸变', '3D沉浸感很棒', '工厂售后响应快吗', '低价款能不能手势控制',
      'WANT，准备下单', '11111111视野多大', '111佩戴稳固吗', '1贵了，性价比一般',
      '怎么买，能不能试戴', 'AR多人协同好玩吗', '3D镜片耐刮吗', 'WANT，工厂货值得冲',
      '11111111有没有收纳盒', '111延迟控制得怎么样', '1期待低价版本', '怎么买，团购发车吗',
      'AR看球赛超爽', '3D眼镜可以换镜片吗', '工厂有没有尾货低价', '贵了，再等等',
      'WANT，想要体验AR', '11111111支持无线投屏吗', '111电池会不会鼓包', '1低价款有没有3D模式',
      '怎么买，怎么下单', 'AR识别速度快', '3D画面流畅不卡顿', '工厂质检严格吗',
      'WANT，求测评', '11111111适合戴眼镜的人吗', '111有没有杂音', '1价格能不能再打下来',
      '怎么买，有没有上门售后', 'AR虚拟大屏绝了', '3D眼镜续航够用吗', '低价款适合尝鲜',
      'WANT，这个黑科技爱了', '11111111会不会容易脏', '111工厂直发速度快', '1贵了，预算不够',
      '怎么买，求渠道', 'AR玩3D解谜游戏', '3D眼镜重量很关键', '工厂拿货更划算',
      '期待低价活动', 'WANT，蹲一波', '11111111画面有没有畸变', '111支持苹果安卓吗',
      '1价格偏高，劝退', '怎么买，7天无理由吗', 'AR办公神器', '3D观影太震撼',
      '工厂有没有现货库存', '低价款会不会阉割功能', 'WANT，想入手', '11111111有没有保修卡',
      '111手势流畅吗', '1贵了，对比别家贵', '怎么买，优惠券在哪领', 'AR实景导航好用',
      '3D镜片透光率高', 'WANT，工厂货源放心', '11111111漏光控制怎么样', '111续航大概几小时',
      '1想要更低的价格', '怎么买，私聊发链接', 'AR多任务窗口很棒', '3D眼镜颜值高不高',
      '工厂批量价很香', '贵了，等大促', 'WANT，心动了', '11111111散热稳吗',
      '111配件包含什么', '1低价款支持串流吗', '怎么买，能不能分期免息', 'AR游戏资源丰富',
      '3D画面色彩真实', '工厂售后靠谱吗', 'WANT，准备冲低价', '11111111压脸吗',
      '111有没有散光适配', '1价格有点高，犹豫', '怎么买，多久发货', 'AR看3D纪录片舒服',
      '3D眼镜防蓝光吗', '低价款入门首选', 'WANT，AR眼镜好酷', '11111111固件更新频繁吗',
      '111工厂包装简约吗', '1贵了，再观望一段时间', '怎么买，小程序下单？', 'AR虚拟屏幕超大',
      '3D眼镜有没有扬声器', '工厂直供性价比高', '想要低价尝鲜', 'WANT，求上车',
      '11111111会不会眩晕感强', '111信号穿墙怎么样', '1价格能不能谈', '怎么买，有没有团购',
      'AR创意玩法超多', '3D画面细节拉满', '工厂有没有瑕疵低价款', 'WANT，蹲工厂福利',
      '11111111适合学生党吗', '111重量控制不错', '1贵了，不值这个价位', '怎么买，支持自提吗',
      'AR投屏看网课好用', '3D眼镜瞳距可调范围', '低价款够用就行', 'WANT，3DAR太顶了',
      '11111111有没有保护套', '111延迟高不高', '1工厂货源稳定吗', '怎么买，客服回复快吗',
      'AR空间游戏沉浸', '3D眼镜能不能外接设备', '贵了，等降价', 'WANT，想要一台玩玩',
      '11111111续航实测多久', '111画面会不会拖影', '1低价款有没有麦克风扬声器', '怎么买，能不能开发票',
      'AR识别精度不错', '3D佩戴不压鼻', 'WANT，工厂直发真香', '11111111有没有色差偏色',
      '111有没有质保几年', '1价格偏高，再看看', '怎么买，现货多吗', 'AR看演唱会太棒',
      '3D眼镜收纳便携吗', '期待工厂低价清仓', '贵了，预算不够', 'WANT，种草入手',
      '11111111手势识别延迟', '111散热会不会烫手', '1低价款能不能连电脑', '怎么买，支持退换吗',
      'AR大屏办公舒服', '3D立体感很强', '工厂质检过关吗', 'WANT，求实测视频',
      '11111111漏光严重不', '111戴久会不会眼累', '1贵了，性价比一般', '怎么买，优惠什么时候出',
      'AR虚拟物体很逼真', '3D镜片耐磨吗', '低价款适合入门', 'WANT，AR黑科技yyds',
      '11111111适配机型多吗', '111工厂发货快不快', '1想要更低价格', '怎么买，链接在哪',
      'AR多人联机好玩', '3D眼镜续航实测', '工厂拿货价更低', '贵了，再等等活动',
      'WANT，蹲低价', '11111111有没有频闪伤眼', '111配件齐全吗', '1低价款阉割严重吗',
      '怎么买，花呗分期？', 'AR画面清晰流畅', '3D观影氛围感强', '工厂售后好不好',
      'WANT，准备下单', '11111111重量轻盈吗', '111瞳距调节顺滑吗', '1价格有点高劝退',
      '怎么买，有没有试用机会', 'AR实景标注好用', '3D眼镜颜值在线', '低价款尝鲜首选',
      'WANT，工厂货靠谱', '11111111有没有固件BUG', '111有没有赠品礼包', '1贵了，等大促降价',
      '怎么买，私聊渠道？', 'AR画画建模很方便', '3D眼镜支持近视佩戴', '工厂直供无中间商溢价',
      '想要低价版本', 'WANT，太喜欢了', '11111111信号稳不稳定', '111续航一天够不够用',
      '1怎么买，多久收到货', 'AR玩赛车游戏超爽', '3D画面无拖影', 'WANT，求上车购买',
      '11111111散热表现怎么样', '111工厂有没有折扣券', '1贵了，超出预算', '低价款支持AR识别吗',
      '3D镜片清晰度不错', '工厂库存充足吗', '怎么买，有没有团购链接', 'AR导航出门很方便',
      'WANT，蹲一波福利', '11111111会不会容易刮花', '111手势跟手程度如何', '1价格能不能再降一点',
      'AR大屏看电影绝了', '3D眼镜佩戴舒适', 'WANT，AR眼镜冲了', '11111111有没有护眼模式',
      '111工厂包装结实吗', '1怎么买，7天无理由退换吗', '低价款性价比不错', '3D沉浸体验拉满',
      '工厂有没有尾货低价出', '贵了，再观望', 'AR多窗口同时工作', 'WANT，想要体验',
      '11111111适配平板吗', '111有没有底噪杂音', '1怎么买，有没有优惠活动', 'AR识别物体很精准',
      '3D视野够大', 'WANT，工厂直发划算', '11111111压鼻梁吗', '111续航虚标吗',
      '1贵了，再等等低价', '低价款适合新手入门', '怎么买，有没有说明书', 'AR串流PC玩3A大作',
      '3D镜片透光很好', '工厂售后方便', 'WANT，种草很久了', '11111111画面会不会糊',
      '111支持无线充电吗', '1价格偏高，纠结要不要买', 'AR虚拟屏幕超大', '3D眼镜轻便',
      'WANT，这个AR设备很酷', '11111111散光能不能戴', '111工厂质检严格吗', '1怎么买，现货什么时候发',
      '想要更低的工厂价', 'AR看教学视频好用', '3D会不会容易头晕', '贵了，性价比一般',
      'WANT，求测评反馈', '11111111有没有收纳袋', '111延迟高不高啊', '1低价款支持手势吗',
      '怎么买，有没有发票', 'AR空间定位稳定', '3D画面色彩自然', 'WANT，蹲工厂活动价',
      '11111111散热控制好吗', '111配件都有啥', '1贵了，预算有限', '工厂直供很香',
      '怎么买，私信给链接', 'AR多人共享画面好玩', '3D眼镜续航够用', '低价款适合尝鲜',
      'WANT，准备入手', '11111111有没有漏光问题', '111兼容鸿蒙吗', '1价格能不能谈低',
      'AR建模渲染快吗', '3D佩戴久不累', 'WANT，AR黑科技爱了', '11111111重量多少g',
      '111工厂发货会不会慢', '1怎么买，支持上门吗', '贵了，再等等降价', 'AR看球赛大屏很爽',
      '3D镜片防刮吗', '工厂有没有质保一年', '想要低价版本', 'WANT，心动',
      '11111111手势识别灵敏吗', '111电池耐用吗', '1怎么买，有没有拼团', 'AR游戏种类多',
      '3D立体感真实', 'WANT，工厂货源靠谱', '11111111有没有色差', '111有没有保护壳',
      '1贵了，对比别家偏高', '低价款功能够用', '怎么买，优惠码在哪', 'AR办公摸鱼神器',
      '3D眼镜颜值好看', '工厂批量拿货便宜', 'WANT，蹲一波低价', '11111111会不会发热严重',
      '111瞳距调节范围大吗', '1AR看3D动漫绝了', '3D画面流畅无卡顿', '贵了，观望中',
      'WANT，求上车', '11111111有没有固件升级', '111散光适配怎么样', '1怎么买，花呗可以付吗',
      '工厂直供没有中间商', 'AR实景标记超实用', '3D眼镜可以外接电源吗', '想要低价尝鲜款',
      'WANT，种草了', '11111111视野广吗', '111佩戴稳固不掉吗', '1价格偏高劝退',
      '怎么买，多久到货', 'AR虚拟桌面很香', '3D镜片质感不错', 'WANT，AR眼镜安排',
      '11111111有没有底噪', '111工厂有没有瑕疵机低价', '1贵了，等大促', '低价款支持投屏',
      '怎么买，有没有售后群', 'AR玩密室类游戏超棒', '3D眼镜防蓝光护眼', '工厂库存稳定',
      'WANT，想要一台', '11111111续航实测几小时', '111散热稳不稳', '1AR画面有没有畸变',
      '3D沉浸感很强', '贵了，再看看别家', 'WANT，工厂直发性价比高', '11111111适合戴厚眼镜吗',
      '111配件礼包有啥', '1怎么买，能不能自提', '想要更低价格', 'AR看地图导航方便',
      '3D眼镜重量轻', '低价款入门刚刚好', 'WANT，蹲福利', '11111111信号会不会断连',
      '111手势会不会误触', '1价格能不能打下来', '怎么买，7天无理由靠谱吗', 'AR多人协作好用',
      '3D画面细腻', 'WANT，这个3DAR太棒', '11111111有没有频闪问题', '111工厂包装简陋吗',
      '1贵了，预算不够', '工厂拿货划算', '怎么买，团购有没有优惠', 'AR画画设计很方便',
      '3D眼镜续航不错', '想要低价版本', 'WANT，准备冲', '11111111漏光控制还行',
      '111支持串流游戏吗', '1AR观影大屏舒服', '3D佩戴不压耳', '贵了，等降价通知',
      'WANT，AR黑科技爱了', '11111111有没有收纳盒', '111延迟能不能接受', '1怎么买，客服联系渠道',
      '低价款适合学生', 'AR识别环境准不准', '3D镜片透光率高', '工厂售后响应快',
      'WANT，求实测', '11111111重量会不会压脸', '111有没有赠品', '1价格偏高，犹豫',
      '怎么买，能不能开发票', 'AR虚拟物体效果逼真', '3D画面色彩准', 'WANT，工厂货放心入',
      '11111111适配手机型号多吗', '111有没有质保', '1贵了，性价比一般', '想要工厂低价清仓',
      '怎么买，链接发我', 'AR赛车游戏沉浸感', '3D眼镜便携易带', '低价款够用就行',
      'WANT，蹲活动', '11111111发热明显吗', '111瞳距调好清晰很多', '1AR看纪录片很棒',
      '3D无明显眩晕', '贵了，再观望', 'WANT，AR眼镜种草', '11111111有没有保护套',
      '111工厂发货快吗', '1怎么买，现货多不多', '工厂直供溢价低', 'AR多窗口办公很爽',
      '3D眼镜支持PC吗', '想要低价尝鲜', 'WANT，想要试试', '11111111手势流畅度如何',
      '111续航会不会拉胯', '1价格能不能谈', '怎么买，拼团发车吗', 'AR空间定位稳',
      '3D镜片耐磨防刮', 'WANT，冲工厂货源', '11111111有没有色差偏冷', '111散光用户友好吗',
      '1贵了，等618大促', '低价款有AR基础功能', '怎么买，有没有教程', 'AR看演唱会大屏',
      '3D眼镜佩戴颜值高', '工厂质检到位', 'WANT，心动很久', '11111111会不会断连',
      '111配件齐全吗', '1AR玩解谜游戏不错', '3D画面流畅顺滑', '贵了，预算不足',
      'WANT，求上车购买', '11111111护眼效果怎么样', '111工厂有没有折扣', '1怎么买，支持分期免息吗',
      '想要更低价格', 'AR实景教学很好用', '3D眼镜续航够用半天', '低价款适合新手',
      'WANT，蹲一波', '11111111视野有没有黑边', '111重量很轻，舒服', '1价格偏高劝退',
      '怎么买，能不能试用一天', 'AR虚拟大屏追剧', '3D立体感拉满', 'WANT，工厂直发真香',
      '11111111有没有固件更新计划', '111包装结实吗', '1贵了，再等等活动', '工厂货源稳定靠谱',
      '怎么买，私信发渠道', 'AR多人游戏欢乐多', '3D镜片清晰度在线', '想要低价版本',
      'WANT，安排', '11111111漏光严重吗', '111散热会不会烫手', '1AR识别速度很快',
      '3D佩戴久了不酸眼', '贵了，再看看', 'WANT，AR太酷了', '11111111有没有底噪杂音',
      '111质保多久', '1怎么买，有没有优惠券', '低价款性价比可以', 'AR串流玩3A很爽',
      '3D眼镜瞳距好调', '工厂拿货价很香', 'WANT，准备下单', '11111111适配平板电脑吗',
      '111手势误触多吗', '1价格能不能降一点', '怎么买，7天无理由放心', 'AR虚拟桌面办公',
      '3D画面真实自然', 'WANT，蹲工厂低价', '11111111有没有收纳包', '111电池会不会衰减快',
      '1贵了，超出预算', '想要尝鲜低价款', '怎么买，有没有拼团链接', 'AR看建筑模型超直观',
      '3D眼镜防蓝光', '工厂售后有保障', 'WANT，种草入手', '11111111画面拖影吗',
      '111支持无线投屏吗', '1AR看动漫3D效果好', '3D沉浸感不错', '贵了，观望一段时间',
      'WANT，这个AR设备爱了', '11111111适合长时间佩戴吗', '111工厂有没有尾货', '1怎么买，多久发货',
      '低价款基础功能齐全', 'AR导航出门不迷路', '3D眼镜颜值高', '工厂直供省去中间商',
      'WANT，求测评', '11111111信号稳定吗', '111有没有频闪伤眼', '1价格偏高，纠结',
      '怎么买，花呗可以付吗', 'AR多人共享画面', '3D镜片透光优秀', 'WANT，工厂货值得冲',
      '11111111配件都包含什么', '111瞳距范围大吗', '1贵了，等降价通知', '想要更低工厂价',
      '怎么买，有没有售后', 'AR画画建模效率高', '3D眼镜续航够用', '低价款适合学生党',
      'WANT，蹲福利活动', '11111111发热控制还行', '111会不会压太阳穴', '1AR大屏看网课舒服',
      '3D画面细腻清晰', '贵了，预算不够', 'WANT，AR眼镜冲了', '11111111有没有保护壳',
      '111发货速度快吗', '1怎么买，能不能自提', '工厂质检严格', 'AR赛车3D沉浸强',
      '3D眼镜便携小巧', '想要低价尝鲜', 'WANT，心动', '11111111手势识别快吗',
      '111续航实测够用', '1价格能不能谈低', '怎么买，有没有发票', 'AR物体识别精准',
      '3D佩戴舒适不累', 'WANT，求上车', '11111111有没有色差偏暖', '111散光能不能正常用',
      '1贵了，对比竞品偏高', '低价款入门首选', '怎么买，优惠什么时候上', 'AR实景标记做笔记',
      '3D镜片耐刮耐磨', '工厂批量采购便宜', 'WANT，想要一台', '11111111漏光控制不错',
      '111支持鸿蒙安卓苹果', '1AR玩恐怖游戏沉浸', '3D无明显眩晕感', '贵了，再等等',
      'WANT，黑科技太棒', '11111111重量多少克', '111质保一年吗', '1怎么买，有没有试用机会',
      '想要低价版本', 'AR看球赛大屏超爽', '3D眼镜可以外接充电宝', '工厂售后方便',
      'WANT，蹲低价', '11111111会不会断连', '111手势跟手流畅', '1价格偏高劝退',
      '怎么买，拼团发车', 'AR虚拟屏幕巨大', '3D画面色彩好看', 'WANT，工厂直发划算',
      '11111111有没有底噪', '111包装简约结实', '1贵了，等大促活动', '低价款够用不折腾',
      '怎么买，客服在哪', 'AR多人联机欢乐', '3D眼镜瞳距顺滑调节', '工厂货源充足',
      'WANT，准备入手', '11111111散热稳定不发烫', '111配件礼包划算吗', '1AR看3D电影绝了',
      '3D立体感很强', '贵了，再看看别家', 'WANT，AR种草很久', '11111111有没有固件BUG',
      '111适合戴近视厚镜片吗', '1怎么买，分期免息吗', '想要工厂尾货低价', 'AR设计建模好用',
      '3D眼镜续航持久', '低价款适合尝鲜', 'WANT，求实测反馈', '11111111视野有没有黑边',
      '111佩戴稳固不掉', '1价格能不能再降', '怎么买，7天无理由退换', 'AR空间定位准确',
      '3D镜片清晰通透', 'WANT，冲！', '11111111收纳方便吗', '111延迟高不高',
      '1贵了，预算有限', '工厂直供没有溢价'
    ],
    
    // 用户名池
    usernamePool: [
      'Abby', 'Adam', 'Aiden', 'Aimee', 'Alex', 'Alice', 'Amber', 'Amy', 'Andy', 'Anna',
      'Arthur', 'Ashley', 'Austin', 'Ava', 'Barry', 'Becky', 'Ben', 'Bella', 'Blake', 'Bob',
      'Bonnie', 'Brady', 'Brianna', 'Bruce', 'Caleb', 'Candy', 'Carl', 'Carla', 'Carmen', 'Carol',
      'Casey', 'Cathy', 'Chad', 'Chloe', 'Chris', 'Cindy', 'Claire', 'Clara', 'Clay', 'Cody',
      'Colin', 'Connie', 'Corey', 'Crystal', 'Daisy', 'Damon', 'Dan', 'Dana', 'Daniel', 'Daphne',
      'Dave', 'David', 'Dawn', 'Dean', 'Diana', 'Dylan', 'Eden', 'Edgar', 'Elena', 'Eli',
      'Ella', 'Ellie', 'Elsa', 'Eric', 'Erica', 'Ethan', 'Eva', 'Evelyn', 'Faith', 'Finn',
      'Fiona', 'Ford', 'Frank', 'Fred', 'Gail', 'Gary', 'Gavin', 'Gina', 'Grace', 'Greg',
      'Hank', 'Hannah', 'Harper', 'Harry', 'Hazel', 'Heidi', 'Henry', 'Holly', 'Hunter', 'Ian',
      'Iris', 'Isaac', 'Ivy', 'Jack', 'Jade', 'James', 'Jana', 'Jared', 'Jasmine', 'Jason',
      'Jay', 'Jenny', 'Jesse', 'Jessica', 'Jill', 'Jim', 'Joan', 'Joe', 'John', 'Jonas',
      'Jordan', 'Joy', 'Judy', 'Julia', 'Julian', 'June', 'Justin', 'Kai', 'Kara', 'Kate',
      'Kathy', 'Katie', 'Keith', 'Kelly', 'Ken', 'Kevin', 'Kim', 'Kira', 'Kyle', 'Lana',
      'Larry', 'Laura', 'Leah', 'Leo', 'Levi', 'Lila', 'Lily', 'Lin', 'Lisa', 'Logan',
      'Lori', 'Lucas', 'Lucy', 'Luke', 'Luna', 'Maggie', 'Mandy', 'Mark', 'Mary', 'Matt',
      'Maya', 'Megan', 'Melissa', 'Mia', 'Mike', 'Miles', 'Molly', 'Monica', 'Morgan', 'Nate',
      'Nina', 'Noah', 'Nora', 'Olive', 'Oliver', 'Oscar', 'Pam', 'Patty', 'Paul', 'Penny',
      'Phoebe', 'Ralph', 'Randy', 'Rita', 'Robin', 'Rocky', 'Rose', 'Ruby', 'Ryan', 'Sally',
      'Sam', 'Sara', 'Scott', 'Sean', 'Serena', 'Shane', 'Sharon', 'Shawn', 'Shelly', 'Sid',
      'Sierra', 'Simon', 'Sofia', 'Sonny', 'Stella', 'Steve', 'Sue', 'Talia', 'Ted', 'Tina',
      'Todd', 'Tom', 'Tony', 'Tracy', 'Tyler', 'Vera', 'Vince', 'Wade', 'Wendy', 'Will'
    ]
  }),

  actions: {
    // 更新配置
    updateConfig(newConfig: Partial<Omit<LiveConfig, 'danmakuIntensity' | 'aiDanmaku'>>) {
      this.config = { ...this.config, ...newConfig }
    },

    // 开始直播
    startLive() {
      this.isLive = true
      if (this.config.likeEnabled) this.startLikeGeneration()
    },

    // 停止直播
    stopLive() {
      this.isLive = false
      if (this.likeTimer) {
        clearInterval(this.likeTimer)
        this.likeTimer = null
      }
    },

    // 开始点赞生成
    startLikeGeneration() {
      if (this.likeTimer) clearInterval(this.likeTimer)
      
      this.likeTimer = setInterval(() => {
        this.generateLike()
      }, 1000 / this.config.likeIntensity)
    },

    // 停止点赞生成
    stopLikeGeneration() {
      if (this.likeTimer) {
        clearInterval(this.likeTimer)
        this.likeTimer = null
      }
    },

    // 生成点赞特效
    generateLike() {
      const likeTypes: LikeEffectType[] = ['heart', 'note', 'star', 'flower']
      const randomType = likeTypes[Math.floor(Math.random() * likeTypes.length)]
      
      const like: LikeEffect = {
        id: Date.now().toString() + Math.random(),
        type: randomType as LikeEffectType,
        x: Math.random() * 100,
        y: Math.random() * 100,
        timestamp: Date.now()
      }
      
      this.likeEffects.push(like)
      
      // 3秒后移除
      setTimeout(() => {
        const index = this.likeEffects.findIndex(l => l.id === like.id)
        if (index > -1) {
          this.likeEffects.splice(index, 1)
        }
      }, 3000)
    },

    // 发送礼物
    sendGift(giftName: string, giftIcon: string, value: number, sender: string) {
      const gift: GiftEffect = {
        id: Date.now().toString() + Math.random(),
        giftName,
        giftIcon,
        value,
        sender,
        timestamp: Date.now()
      }
      
      this.giftEffects.push(gift)
      
      // 5秒后移除
      setTimeout(() => {
        const index = this.giftEffects.findIndex(g => g.id === gift.id)
        if (index > -1) {
          this.giftEffects.splice(index, 1)
        }
      }, 5000)
    },

    // 添加评论 - 支持两种方式：传入完整对象或分别传入参数
    addComment(commentOrContent: CommentItem | string, username: string = '观众', userAvatar: string = '/avatars/default.jpg', level?: string) {
      let comment: CommentItem
      
      if (typeof commentOrContent === 'string') {
        // 传入字符串内容的方式
        comment = {
          id: Date.now().toString() + Math.random(),
          username,
          content: commentOrContent,
          timestamp: Date.now(),
          userAvatar,
          level: level || `Lv.${Math.floor(Math.random() * 50) + 1}`
        }
      } else {
        // 传入完整对象的方式
        comment = commentOrContent
      }
      
      this.comments.push(comment)
      
      // 保持最多50条评论
      if (this.comments.length > 50) {
        this.comments.shift()
      }
    },

    // 生成随机评论
    generateRandomComment() {
      const randomComment = this.commentPool[Math.floor(Math.random() * this.commentPool.length)]
      const randomUsername = this.usernamePool[Math.floor(Math.random() * this.usernamePool.length)]
      const randomAvatar = `/avatars/user${Math.floor(Math.random() * 10) + 1}.jpg`
      const randomLevel = `Lv.${Math.floor(Math.random() * 50) + 1}`
      this.addComment(randomComment as unknown as CommentItem , randomUsername, randomAvatar, randomLevel)
    },

    // 一键清屏
    clearScreen() {
      this.comments = []
      this.likeEffects = []
      this.giftEffects = []
      this.stopFanGrowth()
      this.fans = 0
      this.fanTarget = 0
      this.fanDeadline = 0
      this.clearCount++
    },

    // 设置粉丝目标，在指定秒数内随机涨到目标
    setFanTarget(target: number, seconds: number) {
      this.stopFanGrowth()
      this.fanTarget = Math.max(this.fans, Math.floor(target) || 0)
      if (this.fanTarget <= this.fans) return

      this.fanDeadline = Date.now() + Math.max(1, Math.floor(seconds) || 1) * 1000
      this.fanTimer = setInterval(() => this.growFans(), 1000)
    },

    stopFanGrowth() {
      if (this.fanTimer) {
        clearInterval(this.fanTimer)
        this.fanTimer = null
      }
    },

    growFans() {
      const remaining = this.fanTarget - this.fans
      if (remaining <= 0) {
        this.stopFanGrowth()
        return
      }

      const ticksLeft = Math.max(1, Math.ceil((this.fanDeadline - Date.now()) / 1000))
      if (Date.now() >= this.fanDeadline || ticksLeft === 1) {
        this.fans = this.fanTarget
        this.stopFanGrowth()
        return
      }

      const min = Math.ceil(remaining / ticksLeft)
      const max = Math.ceil(min * 1.8)
      this.fans = Math.min(this.fanTarget, this.fans + min + Math.floor(Math.random() * (max - min + 1)))
    },

    // 一键设置粉丝数量
    setFans(value: number) {
      this.stopFanGrowth()
      this.fans = Math.max(0, Math.floor(value) || 0)
      this.fanTarget = 0
      this.fanDeadline = 0
    },

    // 设置点赞目标，在指定秒数内随机涨到目标
    setLikeTarget(target: number, seconds: number) {
      this.stopLikeGrowth()
      this.likeTarget = Math.max(this.likeCount, Math.floor(target) || 0)
      if (this.likeTarget <= this.likeCount) return

      this.likeDeadline = Date.now() + Math.max(1, Math.floor(seconds) || 1) * 1000
      this.likeGrowTimer = setInterval(() => this.growLikes(), 1000)
    },

    stopLikeGrowth() {
      if (this.likeGrowTimer) {
        clearInterval(this.likeGrowTimer)
        this.likeGrowTimer = null
      }
    },

    growLikes() {
      const remaining = this.likeTarget - this.likeCount
      if (remaining <= 0) {
        this.stopLikeGrowth()
        return
      }

      const ticksLeft = Math.max(1, Math.ceil((this.likeDeadline - Date.now()) / 1000))
      if (Date.now() >= this.likeDeadline || ticksLeft === 1) {
        this.likeCount = this.likeTarget
        this.stopLikeGrowth()
        return
      }

      const min = Math.ceil(remaining / ticksLeft)
      const max = Math.ceil(min * 1.8)
      this.likeCount = Math.min(this.likeTarget, this.likeCount + min + Math.floor(Math.random() * (max - min + 1)))
    },

    // 一键设置点赞数量
    setLikeCount(value: number) {
      this.stopLikeGrowth()
      this.likeCount = Math.max(0, Math.floor(value) || 0)
      this.likeTarget = 0
      this.likeDeadline = 0
    }
  }
})