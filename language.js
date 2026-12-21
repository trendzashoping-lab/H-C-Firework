
/* ==========================================
   FASHION SHOWCASE
   三语切换系统
   中文 / English
   ========================================== */

(function () {

    "use strict";

    // 当前网站语言
    var currentLanguage = localStorage.getItem("websiteLanguage") || "zh";

    // 所有语言文字
var translations = {

    zh: {
        // 导航栏
        home: "首页",
        brands: "品牌",
        featured: "精选商品",
        categories: "商品分类",
        about: "关于我们",
        contact: "联系我们",
        language: "语言",

        // 顶部及主视觉
        topBanner: "好运相伴 · 璀璨时刻",
        exploreBrands: "探索品牌",
        welcome: "烟花迎新春",
        welcomeSubtitle: "好运旺全年！",
        welcomeText: "迎接全新的一年，发现更多款式的烟花。精选不同品牌商品，让每天都有不一样的烟花色彩。",
        welcomeButton: "开启新春探索",
        newYearGreeting: "新年快乐 · 万事如意 · 好运连连",

        // 特色介绍
        benefit1Title: "新春精选",
        benefit1Text: "精选不同品牌商品",
        benefit2Title: "威力更足",
        benefit2Text: "发现你的个人风格",
        benefit3Title: "多元品牌",
        benefit3Text: "不同品牌自由浏览",
        benefit4Title: "商品参考",
        benefit4Text: "图片及视频展示",

        // 品牌及分类
        brandsTitle: "新春品牌",
        brandsSubtitle: "精选",
        brandsDescription: "探索烟花系列，发现属于你的精彩。",
        chooseBrand: "选择品牌",
        allBrands: "全部品牌",
        categoryTitle: "商品分类",
        chooseCategory: "选择分类",
        allCategories: "全部分类",

        // 商品
        products: "商品展示",
        productCount: "商品数量",
        randomProducts: "随机精选商品",
        featuredTitle: "烟花耀新年",
        featuredSubtitle: "财运滚滚来！",
        featuredDescription: "每一次刷新，都有不一样的商品排列。让不同品牌的精选商品带给你新的搭配灵感。",
        viewDetails: "查看商品详情",
        viewAllProducts: "查看全部商品",
        brandLabel: "品牌：",
        categoryLabel: "分类：",
        priceLabel: "价格：",
        descriptionLabel: "商品介绍：",
        noProducts: "这个分类暂时没有商品。",
        noDescription: "暂无商品介绍。",
        noPrice: "价格请咨询",
        productImage: "商品图片",

        // 关于我们
        aboutTitle: "关于我们",
        aboutSubtitle: "让每一次绽放都充满祝福。",
        aboutIntro: "财神烟花 × VIP FIREWORKS 绽放璀璨精彩",
        aboutText: "我们是一支拥有六年烟花销售经验的专业团队，旗下结合「财神烟花」与「VIP FIREWORKS」两大品牌，专注于烟花批发、销售、门市零售及专业焰火设计与燃放服务，致力于为广大客户提供多元化的烟花产品与优质服务。",
        aboutText2: "凭借多年的行业经验与团队专业知识，我们不断精选优质烟花产品，提供丰富的产品种类、多样化的视觉效果及不同档次的选择，无论是节日庆典、喜庆活动还是大型烟花盛会，都能满足不同客户的需求。",
        aboutText3: "六年来，我们始终坚持品质第一、诚信经营、客户至上的理念。从产品挑选到客户服务，每一个环节都认真对待，努力为客户带来更优质、更满意的消费体验。",
        aboutText4: "两大品牌，同一个团队；六年经验，一份坚持。我们将继续以专业、品质与热诚，为每一场庆典增添璀璨光彩。",
        aboutSlogan: "财神送福，VIP 绽放！六年销售专业经验，陪伴每一份精彩！",

        // 关于我们的特色
        aboutPoint1: "多品牌商品展示",
        aboutPoint2: "简单清晰的分类",
        aboutPoint3: "商品图片与视频参考",
        aboutPoint4: "方便浏览的响应式设计",

        // 联系我们
        contactTitle: "新的一年，",
        contactSubtitle: "欢迎联系！",
        contactDescription: "如果你想了解更多品牌及商品资料，欢迎通过以下方式联系我们。",
        contactWish: "祝大家新年快乐 · 万事如意",

        // 页脚
        footerDescription: "发现新款 · 分享灵感 · 展示品牌",
        footerHome: "首页",
        footerBrands: "品牌",
        footerAbout: "关于我们",
        footerContact: "联系我们",
        footer: "版权所有，保留所有权利。",

        // 商品弹窗
        videoTitle: "商品参考视频",
        modalNote: "温馨提示：本网站仅供商品展示及参考。",
        close: "关闭"
    },

    en: {
        // Navigation
        home: "Home",
        brands: "Brands",
        featured: "Featured Products",
        categories: "Categories",
        about: "About Us",
        contact: "Contact Us",
        language: "Language",

        // Top Banner and Hero
        topBanner: "Good Fortune · Brilliant Moments",
        exploreBrands: "Explore Brands",
        welcome: "Welcome the New Year with Fireworks",
        welcomeSubtitle: "Good Fortune All Year Round!",
        welcomeText: "Welcome the new year with an exciting selection of fireworks. Explore products from different brands and bring more colour to every celebration.",
        welcomeButton: "Explore Our Collection",
        newYearGreeting: "Happy New Year · Good Fortune · Best Wishes",

        // Benefits
        benefit1Title: "New Year Selection",
        benefit1Text: "Selected products from different brands",
        benefit2Title: "Powerful Displays",
        benefit2Text: "Discover your favourite styles",
        benefit3Title: "Multiple Brands",
        benefit3Text: "Explore a variety of brands",
        benefit4Title: "Product References",
        benefit4Text: "Product images and videos",

        // Brands and Categories
        brandsTitle: "Featured Firework",
        brandsSubtitle: "Brands",
        brandsDescription: "Explore our firework collections and discover something special.",
        chooseBrand: "Choose a Brand",
        allBrands: "All Brands",
        categoryTitle: "Product Categories",
        chooseCategory: "Choose a Category",
        allCategories: "All Categories",

        // Products
        products: "Our Products",
        productCount: "Products",
        randomProducts: "Featured Selection",
        featuredTitle: "Celebrate the New Year",
        featuredSubtitle: "May Good Fortune Come Your Way!",
        featuredDescription: "Discover a different selection of products every time you refresh. Explore products from various brands and find new inspiration.",
        viewDetails: "View Details",
        viewAllProducts: "View All Products",
        brandLabel: "Brand: ",
        categoryLabel: "Category: ",
        priceLabel: "Price: ",
        descriptionLabel: "Description: ",
        noProducts: "There are currently no products in this category.",
        noDescription: "No product description available.",
        noPrice: "Please contact us for pricing.",
        productImage: "Product Image",

        // About Us
        aboutTitle: "About Us",
        aboutSubtitle: "Making Every Celebration Shine with Blessings.",
        aboutIntro: "CSY Fireworks × VIP FIREWORKS — Bringing Brilliant Moments to Life",
        aboutText: "We are a professional team with six years of experience in the fireworks industry. Bringing together our two brands, CSY Fireworks and VIP FIREWORKS, we specialise in fireworks wholesale, sales, retail, professional fireworks design and display services. We are committed to providing a diverse range of fireworks and quality services to our customers.",
        aboutText2: "With years of industry experience and professional knowledge, we carefully select quality fireworks and offer a wide variety of products, visual effects and price ranges. Whether for festive celebrations, special occasions or large-scale fireworks displays, we strive to meet the needs of different customers.",
        aboutText3: "For six years, we have remained committed to quality, honest business practices and customer satisfaction. From product selection to customer service, we pay attention to every detail and strive to provide a better shopping experience.",
        aboutText4: "Two brands, one team; six years of experience, one shared commitment. We will continue to bring professionalism, quality and passion to every celebration.",
        aboutSlogan: "CSY Brings Good Fortune, VIP Brings the Brilliance! Six Years of Professional Sales Experience.",

        // Our Features
        aboutPoint1: "Products from Multiple Brands",
        aboutPoint2: "Simple and Clear Categories",
        aboutPoint3: "Product Images and Video References",
        aboutPoint4: "Easy-to-Use Responsive Design",

        // Contact Us
        contactTitle: "A New Year, ",
        contactSubtitle: "Let's Connect!",
        contactDescription: "For more information about our brands and products, feel free to contact us through the following channels.",
        contactWish: "Happy New Year · Wishing You Good Fortune",

        // Footer
        footerDescription: "Discover New Products · Share Inspiration · Showcase Brands",
        footerHome: "Home",
        footerBrands: "Brands",
        footerAbout: "About Us",
        footerContact: "Contact Us",
        footer: "All rights reserved.",

        // Product Modal
        videoTitle: "Product Reference Video",
        modalNote: "Notice: This website is for product display and reference purposes only.",
        close: "Close"
    }

};


    // 分类翻译
    var categoryTranslations = {

        "财神": {
            zh: "财神",
            en: "CSY",
        
        },
        
        "VIP": {
            zh: "VIP",
            en: "VIP",
        },

        "马牌": {
            zh: "马牌",
            en: "Horse Brands",
        },

        "招财": {
            zh: "招财",
            en: "Good Fortune",
        },
        
        "其他": {
            zh: "其他",
            en: "Others",
        }
    };


    // 取得当前语言
    window.getCurrentLanguage = function () {
        return currentLanguage;
    };


    // 取得一般文字翻译
    window.translate = function (key) {

        if (
            translations[currentLanguage] &&
            translations[currentLanguage][key]
        ) {
            return translations[currentLanguage][key];
        }

        return key;

    };


    // 翻译分类名称
    window.translateCategory = function (category) {

        var item = categoryTranslations[category];

        if (item && item[currentLanguage]) {
            return item[currentLanguage];
        }

        return category;

    };


    // 取得商品多语言文字
    window.getProductText = function (product, field) {

        if (!product) {
            return "";
        }

        var languageField = field + "_" + currentLanguage;

        if (product[languageField]) {
            return product[languageField];
        }

        return product[field] || "";

    };


    // 更新网页上带有 data-i18n 的文字
    function updateStaticText() {

        var elements = document.querySelectorAll("[data-i18n]");

        for (var i = 0; i < elements.length; i++) {

            var key = elements[i].getAttribute("data-i18n");

            elements[i].textContent = window.translate(key);

        }

        // 更新网页语言属性
        document.documentElement.lang =
            currentLanguage === "zh" ? "zh-CN" :
            currentLanguage === "ms" ? "ms" : "en";

        // 更新选择器
        var selector = document.getElementById("languageSelect");

        if (selector) {
            selector.value = currentLanguage;
        }

    }


    // 切换语言
    window.changeLanguage = function (language) {

        if (!translations[language]) {
            return;
        }

        currentLanguage = language;

        localStorage.setItem("websiteLanguage", language);

        updateStaticText();

        // 通知 script.js 重新显示动态商品和分类
        document.dispatchEvent(
            new CustomEvent("languageChanged")
        );

    };


    // 初始化语言选择器
    function initializeLanguage() {

        var selector = document.getElementById("languageSelect");

        if (selector) {

            selector.value = currentLanguage;

            selector.addEventListener("change", function () {

                window.changeLanguage(selector.value);

            });

        }

        updateStaticText();

    }


    // 等待网页载入
    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeLanguage
        );

    } else {

        initializeLanguage();

    }

})();