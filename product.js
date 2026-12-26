
/* =================================
   FASHION SHOWCASE 商品资料
   新增商品只需要在 PRODUCTS 增加资料
================================= */

const PRODUCTS = [

    {
        id: 1,
        brand: "马牌",
        name: "马牌 3万9 【金玫瑰礼炮】 5/1",
        name_en: "Horse Brand 39000 【Rose Gold】 5/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-64320b27-39cb-4f24-890c-a9417b7a9e43.jpg",
        price: "RM 155.00",
        description: "20 尺",
        description_en: "20 Feet",
        video: "",
        soldOut: false
    },

    {
        id: 2,
        brand: "马牌",
        name: "马牌 【心想事成】（70尺）橙色 5/1",
        name_en: "Horse Brand 70 Feet【Wishes Come True】5/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-02f741df-754e-464c-a239-1fd6e0fef63d.jpg",
        price: "RM 830.00 一箱/Box",
        description: "70尺 全中炮",
        description_en: "All Medium Size Firecrackers",
        video: "",
        soldOut: false
    },

    {
        id: 3,
        brand: "马牌",
        name: "【大老板888】 全中炮玫瑰红（70尺）5/1",
        name_en: "70Feet【BigBoss888】 Rose Red  5/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-361f8ef9-7135-4d0b-9b3d-6a2a2e670f23.jpg",
        price: "RM 155.00",
        description: "70尺 全中炮",
        description_en: "70 Feet All medium size firecrakers",
        video: "",
        soldOut: false
    },

    {
        id: 4,
        brand: "马牌",
        name: "【超级大富豪】 （70尺） 1/1",
        name_en: "70 Feet【Super Billionaire】1/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-fb706f8d-06db-481f-b1d6-fcae52319849.jpg",
        price: "RM 0.00",
        description: "100尺 特红礼炮",
        description_en: "100 Feet Extra Red",
        video: "",
        soldOut: true
    },

    {
        id: 5,
        brand: "金牛",
        name: "金牛 【金玉满堂】 （70尺） 3/1",
        name_en: "Golden Bull 70 Feet【Abundance of Gold And Jade】3/1",
        category: "礼炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-059b4d68-a81b-42f5-9bb0-ed47a457f659.jpg",
        price: "RM 0.00",
        description: "70尺 988礼炮 喜庆吉祥 财源广进",
        description_en: "70 Feet KS988 ",
        video: "",
        soldOut: true
    },

    {
        id: 6,
        brand: "马牌",
        name: "【超级大哥大】 45/12",
        name_en: "【Crazy Robot】 45/12",
        category: "摔炮",
        image: "https://cdn.phototourl.com/anon/2026-12-16-6ae4cb2e-3ff6-4342-be2f-7aaed17b2a4c.jpg",
        price: "RM 17.00",
        description: "",
        video: "",
        soldOut: false
    },

    {
        id: 7,
        brand: "青鸟",
        name: "【狼嚎火箭】 18/6",
        name_en: "【Wolf Rocket】 18/6",
        category: "其他",
        image: "https://cdn.phototourl.com/anon/2026-12-16-4e390f6a-b624-42cf-a300-f0e036d85676.jpg",
        price: "RM 60.00",
        description: "",
        video: "",
        soldOut: false
    },

    {
        id: 8,
        brand: "金牛",
        name: "金牛 【1.75寸 小炮弹】 12/12",
        name_en: "Golden Bull 【1.75 Inch Mini Canonball】 12/12",
        category: "其他",
        image: "https://i.postimg.cc/kX0xyGS4/jin-niu-1-75-12.jpg",
        price: "RM 55.00",
        description: "",
        video: "",
        soldOut: false
    },

    {
        id: 9,
        brand: "财神",
        name: "5寸高0.8寸 【八方来财】 100发 8/1",
        name_en: "5 Inch Height 0.8 Inch Holes 100 Shots【Wealth Come From All Drections】8/1",
        category: "烟花",
        image: "https://i.postimg.cc/sgZ97SHN/mmexport1797433093860.jpg",
        price: "RM 99.00",
        description: "5寸高0.8寸 双层紫+紫蓝效果",
        description_en: "5 Inch Height, 0.8 Inch Hole, Double Purple layer + Purple Blue Effect",
        video: "",
        soldOut: false
    },

    {
        id: 10,
        brand: "招财",
        name: "招财 【观澜天下/观澜盛世/花绕九州】 583发 1/1",
        name_en: "583 Shots【Properous Golden Era】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/1ztwmFh9/mmexport1797433078795.jpg",
        price: "RM 0.00",
        description: "0.8寸+1寸+1.2寸+1.5寸+2寸 西型+扇形+双层效果+网红高级效果",
        description_en: "0.8 Inch+1 Inch+1.2 Inch+1.5 Inch+2 Inch Holes, Various Trendy, Premium Effects",
        video: "",
        soldOut: true
    },

    {
        id: 11,
        brand: "财神",
        name: "财神 【118万 红红火火】（118尺） 4/1",
        name_en: "【Red Hot Prosperity】 (118 Feet) 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/7LDtmm2j/mmexport1797433083059.jpg",
        price: "RM 230.00",
        description: "特红全中炮+足心大炮旦+10尺大布条",
        description_en: "Extra Red, Full Load Medium Firecrakers + Large Core Firecracker + 10 Feet Large Cloth Strip",
        video: ""
    },

    {
        id: 12,
        brand: "红鸟",
        name: "红鸟 【399万 好运来】（20尺） 5/1",
        name_en: "【Good Luck Comes】 (20 Feet) 5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/YqHXpdX2/mmexport1797433085192.jpg",
        price: "RM 170.00",
        description: "399万 特红礼炮",
        description_en: "Extra Red Firecracker",
        video: ""
    },
    
    {
        id: 13,
        brand: "金牛",
        name: "金牛 【踩雷王】 100/20",
        name_en: "Golden Bull 【Firecracker】 100/20",
        category: "摔炮",
        image: "https://i.postimg.cc/7L5vgBrC/mmexport1797433091467.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 14,
        brand: "其他",
        name: "【三角炮】100/50",
        name_en: "【Triangle Firecracker】100/50",
        category: "摔炮",
        image: "https://i.postimg.cc/Sxz7C81P/mmexport1797433096004.jpg",
        price: "RM 7.00",
        description: "",
        video: "",
        soldOut: false
    },
    
    {
        id: 15,
        brand: "其他",
        name: "欧美 【踩雷王】 100/20",
        name_en: "US 【Firecracker】 100/20",
        category: "摔炮",
        image: "https://i.postimg.cc/Hk74X5vq/mmexport1797433098265.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 16,
        brand: "VIP",
        name: "VIP 【惊喜双色】 18/1",
        name_en: "VIP 【Suprise Dual Colors】 18/1",
        category: "花筒",
        image: "https://i.postimg.cc/x1byMHFr/mmexport1797433100945.jpg",
        price: "RM 0.00",
        description: "喷泉花筒",
        description_en: "Fountain Firework Tube",
        video: "",
        soldOut: true
    },
    
    {
        id: 17,
        brand: "VIP",
        name: "VIP 【雨打芭蕉】 24/6",
        name_en: "VIP 【Rain On Banana Leaves】 24/6",
        category: "花筒",
        image: "https://i.postimg.cc/fR0jmXgV/mmexport1797433104253.jpg",
        price: "RM 0.00",
        description: "小型礼花弹",
        description: "Small Ariel Shell",
        video: "",
        soldOut: true
    },
    
    {
        id: 18,
        brand: "金牛",
        name: "金牛 【炸珠响天雷】 20/20/3",
        name_en: "Golden Bull 【Thunderous Sky Shaking Explosion】 20/20/3",
        category: "其他",
        image: "https://i.postimg.cc/GhCxv2Ld/mmexport1797433106584.jpg",
        price: "RM 0.00",
        description: "炸珠响天雷",
        description_en: "Thunderous Sky Shaking Explosion",
        video: "",
        soldOut: true
    },
    
    {
        id: 19,
        brand: "财神",
        name: "3399头 【玫瑰喜炮】 15尺 28/1",
        name_en: "3399 Shots 【Rose Firecrackers】 15 Feet 28/1",
        category: "礼炮",
        image: "https://i.postimg.cc/zfh7ZQsM/mmexport1797433108814.jpg",
        price: "RM 25.00",
        description: "老朱精品 福运到 20粒大炮+小炮+2尺布条",
        description_en: "Good Fortune Arrives, 20 Large Firecrackers + Small Firecrackers + 2 Foot Cloth Strip",
        video: "",
        soldOut: false
    },
    
    {
        id: 20,
        brand: "红鸟",
        name: "4寸高 100发 【瑞兽祥腾】 8/1",
        name_en: "4 Inch Height 【Auspicious Beasts Soar】 100 Shots 8/1",
        category: "烟花",
        image: "https://i.postimg.cc/KYTfSW6W/mmexport1797433112666.jpg",
        price: "RM 130.00",
        description: "4寸高 0.8寸孔洞",
        description_en: "4 Inch Height And 0.8 Inch Holes",
        video: ""
    },
    
    {
        id: 21,
        brand: "发财",
        name: "108尺 【富贵红】 3/1",
        name_en: "【Wealthy Red】 108 Feet 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/Xq9hxJ8D/mmexport1797433141842.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 22,
        brand: "发财",
        name: "89尺 【鸿运】 4/1",
        name_en: "【Great Fortune】 89 Feet 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/NFRVbM4J/mmexport1797433143927.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 23,
        brand: "发财",
        name: "68尺 【满堂红】 4/1",
        neme_en: "【House Full Of Prosperity】 68 Feet 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/GtvNz2Qg/mmexport1797433146027.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 24,
        brand: "发财",
        name: "165尺 【天地龙鳞】 1/1",
        name_en: "【Dragon Scales Of Heaven And Earth】 165 Feet 1/1",
        category: "礼炮",
        image: "https://i.postimg.cc/vT5jXBzN/mmexport1797433148067.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 25,
        brand: "VIP",
        name: "9寸高 【七彩筋斗云】 138发 1/1",
        name_en: "【Seven Colors Somersaulting Clouds】 138 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/c4wgMSNN/mmexport1797433152629.jpg",
        price: "RM 780.00",
        description: "9寸高 0.8寸孔洞",
        description_en: "9 Inch Height And 0.8 Inch Holes",
        video: "",
        soldOut: false
    },
    
    {
        id: 26,
        brand: "VIP",
        name: "【万花之王】 258发 3/1",
        name_en: "【King Of Thousand Flowers】 258 Shots 3/1",
        category: "烟花",
        image: "https://i.postimg.cc/SNC27hpq/mmexport1797433155788.jpg",
        price: "RM 900.00 一箱/Box",
        description: "",
        video: "",
        soldOut: false
    },
    
    {
        id: 27,
        brand: "VIP",
        name: "6寸高 【百花争艳】 300发 1/1",
        name_en:"【Hundred Flowers In Full Bloom】 300 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/jdPwQbrT/mmexport1797433162389.jpg",
        price: "RM 780.00",
        description: "6寸高 0.8寸孔洞",
        description_en: "6 Inch Height And 0.8 Inch Holes",
        video: "",
        soldOut: false
    },
    
    {
        id: 28,
        brand: "VIP",
        name: "【彩蝶飞舞】 136发 1/1",
        name_en: "【Butterflies Dancing In Colors】 136 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/wTLycpdg/mmexport1797433164620.jpg",
        price: "RM 750.00",
        description: "1.2寸孔洞",
        description_en: "1.2 Inch Holes",
        video: "",
        soldOut: false
    },
    
    {
        id: 29,
        brand: "VIP",
        name: "9寸高 【松球】 130发 1/1",
        name_en: "9 Inch Height【Pine Cone】 130 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/rFx0CkLF/mmexport1797433166471.jpg",
        price: "RM 780.00",
        description: "9寸高 1.2寸孔洞",
        description_en: "9 Inch Height And 1.2 Inch Holes",
        video: "",
        soldOut: false
    },
    
    {
        id: 30,
        brand: "VIP",
        name: "5寸【 混合盆花B（2款）】 138发 4/1",
        name_en: "【Mixed Flower Pot B (2 Types)】 138 Shots 4/1",
        category: "烟花",
        image: "https://i.postimg.cc/CLkBHgVd/mmexport1797433168837.jpg",
        price: "RM 740.00 一箱/Box",
        description: "5寸高 0.8寸孔洞 扇形混合盆花",
        description_en: "5 Inch Height And 0.8 Inch Holes, V Shaped Mixed Flower Pot",
        video: "",
        soldOut: false
    },
    
    {
        id: 31,
        brand: "VIP",
        name: "9寸高 1寸+1.2寸【芭蕾盛宴】 188发 1/1",
        name_en: "【Ballet Extravaganza】 188 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/65n2LXNy/mmexport1797433171595.jpg",
        price: "RM 650.00",
        description: "9寸高 1寸+1.2寸孔洞",
        description_en: "9 Inch Height And 1 Inch + 1.2 Inch Hole",
        video: "",
        soldOut: false
    },
    
    {
        id: 32,
        brand: "VIP",
        name: "1寸+1.2寸【空中芭蕾】 218发 1/1",
        name_en: "1 Inch + 1.2 Inch Hole【Aerial Ballet】 218 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/DyLJdTKJ/mmexport1797433174170.jpg",
        price: "RM 750.00",
        description: "1寸+1.2寸孔洞",
        description_en: "1 Inch + 1.2 Inch Hole",
        video: "",
        soldOut: false
    },
    
    {
        id: 33,
        brand: "其他",
        name: "4寸【锦绣山河】 16发 1/1",
        name_en: "【Splendid Landscapes Of The Nation】 16 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/QN4G49hp/mmexport1797433177947.jpg",
        price: "RM 0.00",
        description: "",
        description_en: "4 Inch Hole",
        video: "",
        soldOut: true
    },
    
    {
        id: 34,
        brand: "其他",
        name: "3寸【麒麟送福】 36发 1/1",
        name_en: "【Qilin Brings Good Fortune】 36 Shots 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/jqg0gwt4/mmexport1797433181856.jpg",
        price: "RM 0.00",
        description: "",
        description_en: "3 Inch Hole",
        video: "",
        soldOut: true
    },
    
    {
        id: 35,
        brand: "财神",
        name: "【特色幻彩礼炮】 紫/蓝/绿/金/橙 5/1",
        name_en: "【Special Colorful Celebration Firecracker】 Purple/Blue/Green/Gold/Orange 5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/VsGQGrm4/mmexport1797433183941.jpg",
        price: "RM 1080.00",
        description: "蓝紫金橙 随机颜色",
        description_en: "Purple, Blue, Gold, Orange, Random Color Selection",
        video: "",
        soldOut: false
    },
    
    {
        id: 36,
        brand: "财神",
        name: "【发财炮】（30米）2/1",
        name_en: "【Fortune Firecracker】 30 Feet 2/1",
        category: "礼炮",
        image: "https://i.postimg.cc/DfjkjJnB/mmexport1797433186252.jpg",
        price: "RM 0.00",
        description: "30米 全大炮！！",
        description_en: "30 Feet All Big Firecracker",
        video: "",
        soldOut: true
    },
    
    {
        id: 37,
        brand: "财神",
        name: "【99万红遍天下】 （70尺） 5/1",
        name_en: "【99K Red Cross The World】 70 Feet 5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/05WRWMPX/mmexport1797433188242.jpg",
        price: "RM 175.00",
        description: "",
        video: "",
        soldOut: false
    },
    
    {
        id: 38,
        brand: "财神",
        name: "【118万红红火火】 （88尺） 4/1",
        name_en: "【118K Red Hot Prosperity】 88 Feet 4/1",
        category: "礼炮",
        image: "https://i.postimg.cc/1RChCnsj/mmexport1797433190322.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },
    
    {
        id: 39,
        brand: "财神",
        name: "50万 【第一桶金（满地黄金】） 10/1",
        name_en: "50K 【First Pot Of Gold (Gold Color)】 10/1",
        category: "礼炮",
        image: "https://i.postimg.cc/nzVVmyGK/mmexport1797433247498.jpg",
        price: "RM 89.00",
        description: "",
        video: "",
        soldOut: false
    },
    
    {
        id: 40,
        brand: "财神",
        name: "50万 【第一桶金（特红）】 10/1",
        name_en: "50K First Pot Of Gold (Extra Red) 10/1",
        category: "礼炮",
        image: "https://i.postimg.cc/fLWWdGfc/mmexport1797433257037.jpg",
        price: "RM 89.00",
        description: "",
        video: "",
        soldOut: false
    },
    
    {
        id: 41,
        brand: "财神",
        name: "50万 【第一桶金（大红大紫）】 6/1",
        name_en: "First Pot Of Gold (Purple) 6/1",
        category: "礼炮",
        image: "https://i.postimg.cc/vB88nJtW/mmexport1797433250489.jpg",
        price: "RM 0.00",
        description: "",
        video: "",
        soldOut: true
    },

   {
        id: 42,
        brand: "财神",
        name: "9寸高 1.2寸 100发 【硬货】 1/1",
        name_en: "9 Inch Height 1.2 Inch Hole 100 Shots 【Premium Quality】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/KjTQQ0Jq/mmexport1797433115056.jpg",
        price: "RM 600.00",
        description: "钛雷效果 + 全扇形",
        description_en: "Titanium Thunder Effect + Full Fan Shaped Effect",
        video: "",
    },

   {
        id: 43,
        brand: "财神",
        name: "9寸高 1.2寸 119发 【梦幻水晶】 1/1",
        name_en: "9 Inch Height 1.2 Inch Hole 119 Shots 【Dream Crystal】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/tRnrXgp0/mmexport1797433118592.jpg",
        price: "RM 740.00",
        description: "全扇形",
        description_en: "Full Fan Shaped Effect",
        video: "",
        soldOut: false
    },

   {
        id: 44,
        brand: "财神",
        name: "9寸高 1.2寸 100发 【一路长虹】 2/1",
        name_en: "9 Inch Height 1.2 Inch Hole 100 Shots 【Rainbow Streches Across The Sky】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/FFkP9KN4/mmexport1797433120828.jpg",
        price: "RM 800.00 一箱/Box",
        description: "直型+彩色花束",
        description_en: "Straight-Shot + Multicolored Bouquet Effect",
        video: "",
        soldOut: false
    },

   {
        id: 45,
        brand: "财神",
        name: "9寸高 1.2寸 100发 【粉焰】 1/1",
        name_en: "9 Inch Height 1.2 Inch Hole 100 Shots 【Pink Flame】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/BZPhqv4J/mmexport1797433122857.jpg",
        price: "RM 620.00",
        description: "全扇形",
        description_en: "Full Fan Shaped Effect",
        video: "",
        soldOut: false
    },

   {
        id: 46,
        brand: "财神",
        name: "9寸高 1.2寸 98发 【迎蓝而上】 2/1",
        name_en: "9 Inch Height 1.2 Inch Hole 98 Shots 【Rise With The Blue Sky】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/ZYvfTq4W/mmexport1797433127171.jpg",
        price: "RM 800.00 一箱/Box",
        description: "直型 + 3层效果",
        description_en: "Straight Effect + 3 Layers Effect",
        video: "",
        soldOut: false
    },

   {
        id: 47,
        brand: "财神",
        name: "9寸高 1.2寸 100发 【醉美星空】 1/1",
        name_en: "9 Inch Height 1.2 Inch Hole 100 Shots 【Beautyful Starry Sky】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/qB6mk742/mmexport1797433134937.jpg",
        price: "RM 600.00",
        description: "直型 + 扇形效果",
        description_en: "Straight Effect + Fan Shaped Effect",
        video: "",
        soldOut: false
    },

   {
        id: 48,
        brand: "财神",
        name: "8寸高 1寸 112发 【奇光异光 / 焰遇精彩】 2/1",
        name_en: "8 Inch Height 1 Inch Hole 112 Shots 【Spectacular And Magical Lights】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/VLX6jXBW/mmexport1797433137431.jpg",
        price: "RM 700.00 一箱/Box",
        description: "扇形效果",
        description_en: "Fan Shaped Effect",
        video: "",
        soldOut: false
    },

     {
        id: 49,
        brand: "财神",
        name: "9寸高 1寸+1.2寸 132发 【九天魔音】 2/1",
        name_en: "9 Inch Height 1 + 1.2 Inch Hole 132 Shots 【Divine Sound Of Nine Heavens】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/SNcsWc76/mmexport1797433139597.jpg",
        price: "RM 850.00 一箱/Box",
        description: "歌王 + 轰炸效果",
        description_en: "King Of Singer + Explosive Effect",
        video: "",
        soldOut: false
    },

   {
        id: 50,
        brand: "VIP",
        name: "9寸高 138发 【项羽】 1/1",
        name_en: "9 Inch Height 138 Shots 【Xiang YU】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/Jn303Tnb/mmexport1797433306008.jpg",
        price: "RM 640.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 51,
        brand: "VIP",
        name: "9寸高 138发 【白起】 1/1",
        name_en: "9 Inch Height 138 Shots 【Bai Qi】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/xCG8GsCG/mmexport1797433307817.jpg",
        price: "RM 600.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 52,
        brand: "VIP",
        name: "9寸高 138发 【韩信】 1/1",
        name_en: "9 Inch Height 138 Shots 【Han Xin】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/mD3k3dDF/mmexport1797433309747.jpg",
        price: "RM 680.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 53,
        brand: "VIP",
        name: "9寸高 138发 【薛仁贵】 1/1",
        name_en: "9 Inch Height 138 Shots 【Xue Rengui】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/V69v976B/mmexport1797433311616.jpg",
        price: "RM 680.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 54,
        brand: "VIP",
        name: "9寸高 138发 【霍去病】 1/1",
        name_en: "9 Inch Height 138 Shots 【Huo Qubing】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/wM6vwhyR/mmexport1797433313791.jpg",
        price: "RM 700.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 55,
        brand: "VIP",
        name: "9寸高 138发 【常遇春】 1/1",
        name_en: "9 Inch Height 138 Shots 【Chang Yuchun】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/yxVdLFgR/mmexport1797433315557.jpg",
        price: "RM 600.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 56,
        brand: "VIP",
        name: "10寸高 1.2寸 138发 【张三丰】异形 1/1",
        name_en: "10 Inch Height 1.2 Inch Holes 138 Shots 【Zhang Sanfeng】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/50pYd7MK/mmexport1797433325849.jpg",
        price: "RM 700.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 57,
        brand: "VIP",
        name: "10寸高 1.2寸 138发 【张三丰】异形 1/1",
        name_en: "10 Inch Height 1.2 Holes 138 Shots 【Zhang Sanfeng】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/C1JBTPVv/mmexport1797433323961.jpg",
        price: "RM 700.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 58,
        brand: "VIP",
        name: "11寸高 1.2寸+2寸 138发 【东方不败】异形 1/1",
        name_en: "11 Inch Height 1.2 Inch + 2 Inch Holes 138 Shots 【Dongfang Bubai】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/63z2JjNj/mmexport1797433321936.jpg",
        price: "RM 800.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 59,
        brand: "VIP",
        name: "9寸高 1寸+1.2寸 138发 异形【喜羊羊】狼嚎九重天 1/1",
        name_en: "9 Inch Height 1 Inch + 1.2 Inch Holes 138 Shots 【Pleasant Goat】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/Hx3cDZC6/mmexport1797433318276.jpg",
        price: "RM 580.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 60,
        brand: "VIP",
        name: "7寸高 388发【千禧门】 1/1",
        name_en: "7 Inch Height 388 Shots 【Millennium Gate】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/nrk61mB2/mmexport1797433327932.jpg",
        price: "RM 870.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

   {
        id: 61,
        brand: "VIP",
        name: "1寸+1.2寸+2寸+3寸 88发【楼梯烟花】 1/1",
        name_en: "1 Inch + 1.2 Inch + 2 Inch + 3 Inch Holes 88 Shots 【Staircase Fireworks】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/2ywPxWh0/mmexport1797433329705.jpg",
        price: "RM 800.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 62,
        brand: "VIP",
        name: "4寸高 0.8寸 168发【海军】 3/1",
        name_en: "4 Inch Height 0.8 Inch Holes 168 Shots 【Navy Forces】 3/1",
        category: "烟花",
        image: "https://i.postimg.cc/MHDhYBVt/mmexport1797433331790.jpg",
        price: "RM 650.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 63,
        brand: "VIP",
        name: "4寸高 0.8寸 299发【空军】 2/1",
        name_en: "4 Inch Height 0.8 Inch Holes 299 Shots 【Air Forces】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/QN0NLsm3/mmexport1797433333732.jpg",
        price: "RM 750.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 64,
        brand: "VIP",
        name: "4寸高 0.8寸 268发【陆军】 2/1",
        name_en: "4 Inch Height 0.8 Inch Holes 268 Shots 【Army Forces】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/FzZ2xS3C/mmexport1797433335771.jpg",
        price: "RM 600.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 65,
        brand: "其他",
        name: "2寸 48发【胜者为王】 1/1",
        name_en: "2 Inch Holes 48 Shots 【The Winner Takes All】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/QMvKJ43G/mmexport1798033798729.jpg",
        price: "RM 0.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: true
    },

    {
        id: 66,
        brand: "其他",
        name: "1.2寸 132发【龙行天下】 2/1",
        name_en: "1.2 Inch Holes 132 Shots 【Dragon Rules The World】 2/1",
        category: "烟花",
        image: "https://i.postimg.cc/hGNQ1yBn/mmexport1798033808203.jpg",
        price: "RM 0.00",
        description: "歌王效果",
        description_en: "King Of Singers Effect",
        video: "",
        soldOut: true
    },

    {
        id: 67,
        brand: "VIP",
        name: "7寸高 238发【喜临门】 1/1",
        name_en: "7 Inch Height 238 Shots 【Joyful Blessings Arrive】 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/3wz0FSTH/mmexport1798033874875.jpg",
        price: "RM 630.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 68,
        brand: "蓝梦",
        name: "蓝梦【3000头】顺利红 15尺 30/1",
        name_en: "Blue Dreams 【3000 Shots】Fortune Red 30/1",
        category: "礼炮",
        image: "https://i.postimg.cc/SspQ4fJW/photo-2026-12-25-22-50-41.jpg",
        price: "RM 25.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 69,
        brand: "其他",
        name: "【3000头】全中炮玫瑰 12尺 30/1",
        name_en: "【3000 Shots】Rose Pink 12 Feet 30/1",
        category: "礼炮",
        image: "https://i.postimg.cc/W3PpVwhG/photo-2026-12-25-22-50-38.jpg",
        price: "RM 25.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 70,
        brand: "其他",
        name: "【3000头】顺利红 14尺 20/1",
        name_en: "【3000 Shots】Fortune Red 14 Feet 20/1",
        category: "礼炮",
        image: "https://i.postimg.cc/3wGrzcJG/photo-2026-12-25-22-49-50.jpg",
        price: "RM 25.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 71,
        brand: "其他",
        name: "【3000头】顺利红 19尺 30/1",
        name_en: "【3000 Shots】Fortune Red 19 Feet 30/1",
        category: "礼炮",
        image: "https://i.postimg.cc/j5rqT4LL/photo-2026-12-25-22-50-34.jpg",
        price: "RM 25.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 72,
        brand: "红鸟",
        name: "5寸高 0.8寸 122发【烟花飞梦】 6/1",
        name_en: "5 Inch Height 0.8 Inch Holes 122 Shots 【Fireworks Dream In The Sky】 6/1",
        category: "烟花",
        image: "https://i.postimg.cc/d0KCDdf2/photo-2026-12-26-00-05-41.jpg",
        price: "RM 120.00",
        description: "直+扇形+蓝春天芭蕾效果",
        description_en: "Straight + Fan-Shaped + Blue Spring Ballet Effect",
        video: "",
        soldOut: false
    },

    {
        id: 73,
        brand: "蓝梦",
        name: "4寸高 0.8寸 39发【凤舞九天】 18/1",
        name_en: "4 Inch Height 0.8 Inch Holes 39 Shots 【Phoenix Dance Across Nine Heavens】 18/1",
        category: "烟花",
        image: "https://i.postimg.cc/43Tcnt0Q/photo-2026-12-26-00-05-45.jpg",
        price: "RM 38.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 74,
        brand: "蓝梦",
        name: "5寸高 0.8寸 50发【龙腾盛世】 15/1",
        name_en: "5 Inch Height 0.8 Inch Holes 50 Shots 【Dragon Soars in a Glorious Era】 15/1",
        category: "烟花",
        image: "https://i.postimg.cc/SKp9j8P7/photo-2026-12-26-00-05-55.jpg",
        price: "RM 47.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 75,
        brand: "模压",
        name: "4寸高 0.8寸 16发【火树银花】 32/1",
        name_en: "4 Inch Height 0.8 Inch Holes 16 Shots 【Silver Flowers and Flaming Trees】 32/1",
        category: "烟花",
        image: "https://i.postimg.cc/fbhdkXPv/photo-2026-12-26-00-05-58.jpg",
        price: "RM 19.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 76,
        brand: "VIP",
        name: "VIP【超级魔法棒】 12/10/10",
        name_en: "VIP【Super Magic Wand】 12/10/10",
        category: "其他",
        image: "https://i.postimg.cc/8zF5D5PJ/photo-2026-12-26-00-37-28.jpg",
        price: "RM 49.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 77,
        brand: "VIP",
        name: "VIP【7寸电光花】 30/50/8",
        name_en: "VIP【7 Inch Electric Spark Flower】 30/50/8",
        category: "其他",
        image: "https://i.postimg.cc/sDHXtSy9/photo-2026-12-26-00-37-37.jpg",
        price: "RM 20.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 78,
        brand: "VIP",
        name: "VIP【天地双响】 48/6",
        name_en: "VIP【Heaven and Earth Double Boom】 48/6",
        category: "其他",
        image: "https://i.postimg.cc/157tL6Pr/photo-2026-12-26-00-37-40.jpg",
        price: "RM 17.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 79,
        brand: "红鸟",
        name: "红鸟【炸珠大地开花】 50/50",
        name_en: "【Ground Blooming Burst】 50/50",
        category: "其他",
        image: "https://i.postimg.cc/bwGJ8JNG/photo-2026-12-26-00-37-43.jpg",
        price: "RM 17.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 80,
        brand: "红鸟",
        name: "红鸟【采菊烟花】40/12/12",
        name_en: "【Chrysanthemum Fireworks】 40/12/12",
        category: "其他",
        image: "https://i.postimg.cc/g2wJdJkZ/photo-2026-12-26-00-37-45.jpg",
        price: "RM 25.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 81,
        brand: "VIP",
        name: "【东方巨龙】3/1",
        name_en: "【Oriental Dragon】 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/9fZym1FB/VIP-wu-cai6m-3-1.jpg",
        price: "RM 540.00 一箱/Box",
        description: "五彩 2米长",
        description_en: "Multicolored 2 Meters Long",
        video: "",
        soldOut: false
    },

    {
        id: 82,
        brand: "VIP",
        name: "【东方巨龙】3/1",
        name_en: "【Oriental Dragon】 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/hGTVDMPb/VIP-te-hong6m-3-1.jpg",
        price: "RM 540.00 一箱/Box",
        description: "特红 2米长",
        description_en: "Extra Red Colors 2 Meters Long",
        video: "",
        soldOut: false
    },

    {
        id: 83,
        brand: "VIP",
        name: "【东方巨龙】3/1",
        name_en: "【Oriental Dragon】 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/vmf5YXHr/VIP-mei-gui-6m-3-1.jpg",
        price: "RM 540.00 一箱/Box",
        description: "玫瑰红 2米长",
        description_en: "Rose Red Colors 2 Meters Long",
        video: "",
        soldOut: false
    },

    {
        id: 84,
        brand: "VIP",
        name: "【东方巨龙】3/1",
        name_en: "【Oriental Dragon】 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/YSYQr8qN/VIP-huang6m-3-1.jpg",
        price: "RM 540.00 一箱/Box",
        description: "黄金 2米长",
        description_en: "Gold Colors 2 Meters Long",
        video: "",
        soldOut: false
    },

    {
        id: 85,
        brand: "VIP",
        name: "十万头【开门红】45尺 3/1",
        name_en: "100k Shots【Prosperous Start】45 Feet 3/1",
        category: "礼炮",
        image: "https://i.postimg.cc/C5g0yhrG/photo-2026-12-26-01-04-24.jpg",
        price: "RM 900.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 86,
        brand: "VIP",
        name: "一百万头【超级全大炮】100尺 1/1",
        name_en: "1M Shots【Super All-Large Firecrackers】100 Feet 1/1",
        category: "礼炮",
        image: "https://i.postimg.cc/tJjb0qvh/photo-2026-12-26-01-04-30.jpg",
        price: "RM 650.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 87,
        brand: "VIP",
        name: "9米【贵族全中炮】10/1",
        name_en: "9 Meters【Noble Class All Medium Firecrackers】 10/1",
        category: "礼炮",
        image: "https://i.postimg.cc/PJjHGXVz/photo-2026-12-26-01-04-33.jpg",
        price: "RM 660.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 88,
        brand: "VIP",
        name: "30万头【开门红】75尺 2/1",
        name_en: "300K Shots【Prosperous Start】75 Feet 2/1",
        category: "礼炮",
        image: "https://i.postimg.cc/sxrzFjHP/photo-2026-12-26-01-04-35.jpg",
        price: "RM 920.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 89,
        brand: "VIP",
        name: "9米橘色【大吉大利】全中炮 10/1",
        name_en: "9 Meters Orange Color【Great Fortune & Great Prosperity】All Medium Firecrackers 2/1",
        category: "礼炮",
        image: "https://i.postimg.cc/brhPXyVg/photo-2026-12-26-01-04-37.jpg",
        price: "RM 740.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 90,
        brand: "VIP",
        name: "10寸高 138发【郭靖】F1 1/1",
        name_en: "10 Inch Height 138 Shots 【Guo Jing】F1 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/pTzVPQcS/VIP10-1-1-2(138)1-1.jpg",
        price: "RM 620.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 91,
        brand: "VIP",
        name: "10寸高 138发【张无忌】F8 1/1",
        name_en: "10 Inch Height 138 Shots 【Zhang Wuji】F8 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/yxK1xJ2n/VIP10-1-2-2(138)1-1.jpg",
        price: "RM 680.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 92,
        brand: "VIP",
        name: "9寸高 138发【金椰王】FA02 1/1",
        name_en: "9 Inch Height 138 Shots 【Golden Coconut King】FA02 1/1",
        category: "烟花",
        image: "https://i.postimg.cc/FR3FhbC2/VIP9-1-2(138)1-1.jpg",
        price: "RM 580.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 93,
        brand: "VIP",
        name: "10寸高 1寸 100发【狼嚎雪瀑布】1/1",
        name_en: "10 Inch Height 0.8 Inch Holes 100 Shots 【Wolf Howl Snowfall Waterfall】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/W3gpsmYW/VIP-lang-hao-V10100.jpg",
        price: "RM 580.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 94,
        brand: "VIP",
        name: "6寸高 308发【百乐门】1/1",
        name_en: "6 Inch Height 308 Shots 【Paradise Pavilion】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/brPyrG4F/VIP-bai-le-men6308.jpg",
        price: "RM 730.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 95,
        brand: "VIP",
        name: "0.8寸+1寸+1.2寸 530发【至尊长虹】1/1",
        name_en: "0.8 Inch + 1 Inch + 1.2 Inch Holes 530 Shots 【Supreme Rainbow On the Sky】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/QddpVV3V/photo-2026-12-26-21-09-57.jpg",
        price: "RM 3388.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 96,
        brand: "VIP",
        name: "2寸 88发【罗马之夜】1/1",
        name_en: "2 Inch Holes 88 Shots 【Night in Rome】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/7hBSNy1r/photo-2026-12-26-21-28-12.jpg",
        price: "RM 780.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 97,
        brand: "VIP",
        name: "2寸 108发【财气冲天】1/1",
        name_en: "2 Inch Holes 108 Shots 【Fortune Soars to the Sky】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/j28yhr6T/photo-2026-12-26-21-28-06.jpg",
        price: "RM 950.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 98,
        brand: "VIP",
        name: "2.75寸 36发【礼花弹烟花】1/1",
        name_en: "2.75 Inch Holes 36 Shots 【Aerial Shell Fireworks】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/J07bJhXM/photo-2026-12-26-21-28-17.jpg",
        price: "RM 880.00",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 99,
        brand: "VIP",
        name: "1寸 99发【狼嚎雪瀑布】1/1",
        name_en: "1 Inch Holes 99 Shots 【Wolf Howl Snowfall Waterfall】1/1",
        category: "烟花",
        image: "https://i.postimg.cc/nrdq1tKX/photo-2026-12-26-21-28-21.jpg",
        price: "RM 650.00",
        description: "扇形效果",
        description_en: "Fan Shaped Effect",
        video: "",
        soldOut: false
    },

    {
        id: 100,
        brand: "VIP",
        name: "【三万九玫瑰金】5/1",
        name_en: "【39000 Rose Gold Firecracker】5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/wjxjpmpp/photo-2026-12-26-21-28-24.jpg",
        price: "RM 860.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 101,
        brand: "VIP",
        name: "68尺【国旗红】5/1",
        name_en: "68 Feet【National Flag Red】5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/bwYwhtjR/photo-2026-12-26-21-28-33.jpg",
        price: "RM 810.00 一箱/Box",
        description: "全中炮",
        description_en: "All Medium Firecracker",
        video: "",
        soldOut: false
    },

    {
        id: 102,
        brand: "VIP",
        name: "23尺【金龙鱼三万九】5/1",
        name_en: "23 Feet【Golden Arowana 39K】5/1",
        category: "礼炮",
        image: "https://i.postimg.cc/13R3QqZ2/photo-2026-12-26-21-28-36.jpg",
        price: "RM 840.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 103,
        brand: "财神",
        name: "【5寸特效礼花弹】24/1",
        name_en: "【5 Inch Special Effect Aerial Shells】24/1",
        category: "礼花弹",
        image: "https://i.postimg.cc/59LPcP1n/te-xiao5-24-1.jpg",
        price: "RM 1320.00 一箱/Box",
        description: "",
        description_en: "",
        video: "",
        soldOut: false
    },

    {
        id: 104,
        brand: "财神",
        name: "【6寸虎尾花弹】10/1",
        name_en: "【6 Inch Tail Tiger Tail Aerial Shells】10/1",
        category: "礼花弹",
        image: "https://i.postimg.cc/xjMsrsY5/hu-wei6-10-1.jpg",
        price: "RM 970.00 一箱/Box",
        description: "3种网红高级效果",
        description_en: "3 Premium Viral Effects",
        video: "",
        soldOut: false
    },

    {
        id: 105,
        brand: "财神",
        name: "【6寸虎尾花弹】10/1",
        name_en: "【6 Inch Tail Tiger Tail Aerial Shells】10/1",
        category: "礼花弹",
        image: "https://i.postimg.cc/xjMsrsY5/hu-wei6-10-1.jpg",
        price: "RM 970.00 一箱/Box",
        description: "5种效果",
        description_en: "5 Type Of Effect",
        video: "",
        soldOut: false
    }


];


/* 品牌排列顺序 */

const BRANDS = [
    
    "财神",
    "VIP",
    "金牛",
    "马牌",
    "招财"
    
];


/* 联系方式：记得替换成自己的资料 */

const CONTACT_INFO = [

    {
        name: "WhatsApp",
        value: "+60 12-345 6789",
        icon: "📱",
        link: "https://wa.me/60123456789"
    },

    {
        name: "Instagram",
        value: "@your_instagram",
        icon: "📸",
        link: "https://www.instagram.com/"
    },
    
    {
        name: "Facebook",
        value: "Fashion Showcase",
        icon: "📘",
        link: "https://www.facebook.com/"
    },

    {
        name: "Email",
        value: "hello@example.com",
        icon: "✉️",
        link: "mailto:hello@example.com"
    }

];
