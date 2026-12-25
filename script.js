
/* ==========================================
   FASHION SHOWCASE
   品牌商品展示网站
   JavaScript 主程序
   ========================================== */


/* ==========================================
   1. 网站初始化
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

   // 手机版导航菜单
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        menuBtn.textContent =
            navMenu.classList.contains("active") ? "✕" : "☰";

    });

    // 点击导航链接后自动关闭菜单
    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            menuBtn.textContent = "☰";

        });

    });

}

    // 读取商品资料
    var productData = [];

    if (typeof PRODUCTS !== "undefined" && Array.isArray(PRODUCTS)) {
        productData = PRODUCTS;
    }

    // 读取品牌资料
    var brandData = [];

    if (typeof BRANDS !== "undefined" && Array.isArray(BRANDS)) {
        brandData = BRANDS;
    }

    // 当前选择
    var selectedBrand = "全部品牌";
    var selectedCategory = "全部分类";

    // HTML 展示区域
    var brandNavigation = document.getElementById("brandNavigation");
    var categoryNavigation = document.getElementById("categoryNavigation");
    var productGrid = document.getElementById("productGrid");
    var randomGrid = document.getElementById("randomGrid");

    // 检查商品资料
    if (productData.length === 0) {
        console.error("没有读取到商品资料，请检查 products.js。");

        if (productGrid) {
            productGrid.textContent = "暂时没有商品，请检查商品资料。";
        }

        return;
    }


    /* ==========================================
       2. 辅助功能
       ========================================== */

    // 创建 HTML 元素
    function createElement(tagName, className, text) {

        var element = document.createElement(tagName);

        if (className) {
            element.className = className;
        }

        if (text !== undefined && text !== null) {
            element.textContent = text;
        }

        return element;
    }


    // 获取商品品牌
    function getBrand(product) {

        return product.brand || "其他品牌";

    }


    // 获取商品分类
    function getCategory(product) {

        return product.category || "其他";

    }


    // 随机打乱数组
    function shuffleArray(array) {

        var result = array.slice();

        for (var i = result.length - 1; i > 0; i--) {

            var j = Math.floor(Math.random() * (i + 1));

            var temp = result[i];

            result[i] = result[j];

            result[j] = temp;

        }

        return result;

    }


    /* ==========================================
       3. 整理品牌资料
       ========================================== */

    function getAllBrands() {

        var brands = [];

        // 读取 BRANDS 数组
        for (var i = 0; i < brandData.length; i++) {

            var brandName = brandData[i];

            if (typeof brandName === "object" && brandName !== null) {
                brandName = brandName.name || brandName.brand;
            }

            if (brandName && brands.indexOf(brandName) === -1) {
                brands.push(brandName);
            }

        }

        // 自动读取商品里面的品牌
        for (var j = 0; j < productData.length; j++) {

            var name = getBrand(productData[j]);

            if (brands.indexOf(name) === -1) {
                brands.push(name);
            }

        }

        return brands;

    }


    /* ==========================================
       4. 显示品牌导航
       ========================================== */

    function renderBrands() {

        if (!brandNavigation) {
            console.error("找不到 brandNavigation。");
            return;
        }

        brandNavigation.innerHTML = "";

        var allButton = createElement(
            "button",
            "brand-btn",
            translate("allBrands")
        );

        if (selectedBrand === "全部品牌") {
            allButton.classList.add("active");
        }

        allButton.addEventListener("click", function () {

            selectedBrand = "全部品牌";
            selectedCategory = "全部分类";

            renderBrands();
            renderCategories();
            renderProducts();

        });

        brandNavigation.appendChild(allButton);

        var brands = getAllBrands();

        for (var i = 0; i < brands.length; i++) {

            (function (brandName) {var button = createElement(
                    "button",
                    "brand-btn",
                    brandName
                );

                if (selectedBrand === brandName) {
                    button.classList.add("active");
                }

                button.addEventListener("click", function () {

                    selectedBrand = brandName;
                    selectedCategory = "全部分类";

                    renderBrands();
                    renderCategories();
                    renderProducts();

                });

                brandNavigation.appendChild(button);

            })(brands[i]);

        }

    }


    /* ==========================================
       5. 显示商品分类
       ========================================== */

    function renderCategories() {

        if (!categoryNavigation) {
            console.error("找不到 categoryNavigation。");
            return;
        }

        categoryNavigation.innerHTML = "";

        var allButton = createElement(
            "button",
            "category-btn",
            translate("allCategories")
        );

        if (selectedCategory === "全部分类") {
            allButton.classList.add("active");
        }

        allButton.addEventListener("click", function () {

            selectedCategory = "全部分类";

            renderCategories();
            renderProducts();

        });

        categoryNavigation.appendChild(allButton);

        var categories = [];

        for (var i = 0; i < productData.length; i++) {

            var product = productData[i];

            // 只读取当前品牌的分类
            if (
                selectedBrand === "全部品牌" ||
                getBrand(product) === selectedBrand
            ) {

                var categoryName = getCategory(product);

                if (categories.indexOf(categoryName) === -1) {
                    categories.push(categoryName);
                }

            }

        }

        for (var j = 0; j < categories.length; j++) {

            (function (categoryName) {

                var button = createElement(
                    "button",
                    "category-btn",
                    translateCategory(categoryName)
                );

                if (selectedCategory === categoryName) {
                    button.classList.add("active");
                }

                button.addEventListener("click", function () {

                    selectedCategory = categoryName;

                    renderCategories();
                    renderProducts();

                });

                categoryNavigation.appendChild(button);

            })(categories[j]);

        }

    }


    /* ==========================================
       6. 商品详情弹窗
       ========================================== */

    function createProductModal() {

        var oldModal = document.getElementById("showcaseModal");

        if (oldModal) {
            return oldModal;
        }

        var modal = createElement("div", "modal");

        modal.id = "showcaseModal";

        modal.style.display = "none";
        modal.style.position = "fixed";
        modal.style.left = "0";
        modal.style.top = "0";
        modal.style.width = "100%";
        modal.style.height = "100%";
        modal.style.backgroundColor = "rgba(0,0,0,0.75)";
        modal.style.zIndex = "9999";
        modal.style.overflowY = "auto";
        modal.style.padding = "25px";
        modal.style.boxSizing = "border-box";

        var content = createElement("div", "modal-content");

        content.style.position = "relative";
        content.style.backgroundColor = "#ffffff";
        content.style.maxWidth = "650px";
        content.style.width = "100%";
        content.style.margin = "30px auto";
        content.style.padding = "25px";
        content.style.borderRadius = "15px";
        content.style.boxSizing = "border-box";

        var closeButton = createElement(
            "button",
            "close-modal",
            "×"
        );

closeButton.type = "button";
        closeButton.style.position = "absolute";
        closeButton.style.right = "15px";
        closeButton.style.top = "10px";
        closeButton.style.fontSize = "30px";
        closeButton.style.border = "none";
        closeButton.style.background = "none";
        closeButton.style.cursor = "pointer";

        var image = createElement("img", "modal-image");

        image.id = "showcaseModalImage";
        image.style.width = "100%";
        image.style.maxHeight = "350px";
        image.style.objectFit = "contain";

        var title = createElement("h2", "modal-title");
        title.id = "showcaseModalTitle";

        var brand = createElement("p", "modal-brand");
        brand.id = "showcaseModalBrand";

        var category = createElement("p", "modal-category");
        category.id = "showcaseModalCategory";

        var price = createElement("h3", "modal-price");
        price.id = "showcaseModalPrice";

        var description = createElement("p", "modal-description");
        description.id = "showcaseModalDescription";

        var video = createElement("video", "modal-video");

        video.id = "showcaseModalVideo";
        video.controls = true;
        video.style.width = "100%";
        video.style.marginTop = "15px";

        var videoSource = document.createElement("source");

        videoSource.id = "showcaseModalVideoSource";
        videoSource.type = "video/mp4";

        video.appendChild(videoSource);

        content.appendChild(closeButton);
        content.appendChild(image);
        content.appendChild(title);
        content.appendChild(brand);
        content.appendChild(category);
        content.appendChild(price);
        content.appendChild(description);
        content.appendChild(video);

        modal.appendChild(content);

        document.body.appendChild(modal);

        closeButton.addEventListener("click", closeProductModal);

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeProductModal();
            }

        });

        return modal;

    }


    // 打开商品详情
    function openProductModal(product) {

        var modal = createProductModal();

        document.getElementById("showcaseModalImage").src =
            product.image || "";

        document.getElementById("showcaseModalImage").alt =
            product.name || "商品图片";

        document.getElementById("showcaseModalBrand").textContent =
            translate("brandLabel") + getBrand(product);

        document.getElementById("showcaseModalBrand").textContent =
            "品牌：" + getBrand(product);

        document.getElementById("showcaseModalCategory").textContent =
           translate("categoryLabel") +
           translateCategory(getCategory(product));

        document.getElementById("showcaseModalPrice").textContent =
           translate("priceLabel") +
           (product.price || translate("noPrice"));

        document.getElementById("showcaseModalDescription").textContent =
           translate("descriptionLabel") +
           (getProductText(product, "description") || translate("noDescription"));

        var video = document.getElementById("showcaseModalVideo");

        var videoSource = document.getElementById(
            "showcaseModalVideoSource"
        );

        if (product.video) {

            videoSource.src = product.video;

            video.style.display = "block";

            video.load();

        } else {

            video.pause();

            videoSource.removeAttribute("src");

            video.load();

            video.style.display = "none";

        }

        modal.style.display = "block";

        document.body.style.overflow = "hidden";

    }


    // 关闭商品详情
    function closeProductModal() {

        var modal = document.getElementById("showcaseModal");

        if (modal) {

            modal.style.display = "none";

            var video = document.getElementById("showcaseModalVideo");

            if (video) {
                video.pause();
            }

        }

        document.body.style.overflow = "";

    }


    // 按下 ESC 关闭弹窗
    document.addEventListener("keydown", function (event) {if (event.key === "Escape") {
            closeProductModal();
        }

    });


    /* ==========================================
       购物清单 + WhatsApp 系统
       ========================================== */

// WhatsApp 联系号码
const WHATSAPP_NUMBER = "60138197327";

// 购物清单储存
let shoppingCart = [];

try {
    shoppingCart = JSON.parse(
        localStorage.getItem("hcFireworkCart") || "[]"
    );

    if (!Array.isArray(shoppingCart)) {
        shoppingCart = [];
    }
} catch (error) {
    shoppingCart = [];
}

// 读取商品资料
function findCartProduct(id) {
    return productData.find(function (product) {
        return String(product.id) === String(id);
    });
}

// 读取价格数字
function getCartPrice(product) {
    const price = String(product.price || "");
    const number = price.replace(/[^0-9.]/g, "");
    return parseFloat(number) || 0;
}

// 格式化金额
function formatCartMoney(amount) {
    return "RM " + amount.toFixed(2);
}

// 保存购物清单
function saveShoppingCart() {
    localStorage.setItem(
        "hcFireworkCart",
        JSON.stringify(shoppingCart)
    );
}

// 建立购物清单界面
const cartRoot = document.createElement("div");
cartRoot.id = "hcCartRoot";

cartRoot.innerHTML = `
    <button id="cartFloatBtn" type="button">
        🛒 <span id="cartBadge">0</span>
        <span id="cartFloatText">我的清单</span>
    </button>

    <div id="cartPanel">
        <div class="cart-header">
            <h2 id="cartTitle">我的想要清单</h2>
            <button id="cartCloseBtn" type="button">×</button>
        </div>

        <div id="cartItems"></div>

        <div class="cart-footer">
            <div id="cartTotal"></div>
            <button id="cartClearBtn" type="button">
                清空清单
            </button>
            <button id="cartWhatsAppBtn" type="button">
                WhatsApp 询价
            </button>
        </div>
    </div>
`;

document.body.appendChild(cartRoot);

// 购物清单文字
function getCartLanguage() {
    return typeof getCurrentLanguage === "function"
        ? getCurrentLanguage()
        : "zh";
}

// 打开购物清单
document.getElementById("cartFloatBtn").addEventListener(
    "click",
    function () {
        document.getElementById("cartPanel").classList.add("show");
    }
);

// 关闭购物清单
document.getElementById("cartCloseBtn").addEventListener(
    "click",
    function () {
        document.getElementById("cartPanel").classList.remove("show");
    }
);

// 添加商品
function addToShoppingCart(product) {
    if (product.soldOut === true) {
    return;
}
    const existing = shoppingCart.find(function (item) {
        return String(item.id) === String(product.id);
    });

    if (existing) {
        existing.quantity += 1;
    } else {
        shoppingCart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveShoppingCart();
    renderShoppingCart();

    document.getElementById("cartPanel").classList.add("show");
}

// 修改商品数量
function changeCartQuantity(id, amount) {
    const item = shoppingCart.find(function (item) {
        return String(item.id) === String(id);
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        shoppingCart = shoppingCart.filter(function (product) {
            return String(product.id) !== String(id);
        });
    }

    saveShoppingCart();
    renderShoppingCart();
}

// 删除商品
function removeCartProduct(id) {
    shoppingCart = shoppingCart.filter(function (item) {
        return String(item.id) !== String(id);
    });

    saveShoppingCart();
    renderShoppingCart();
}

// 显示购物清单
function renderShoppingCart() {
    const lang = getCartLanguage();
    const isEnglish = lang === "en";

    const itemsArea = document.getElementById("cartItems");
    const totalArea = document.getElementById("cartTotal");
    const badge = document.getElementById("cartBadge");

    const validItems = shoppingCart.filter(function (item) {
        return findCartProduct(item.id);
    });

    const totalQuantity = validItems.reduce(function (sum, item) {
        return sum + item.quantity;
    }, 0);

    const totalPrice = validItems.reduce(function (sum, item) {
        const product = findCartProduct(item.id);
        return sum + getCartPrice(product) * item.quantity;
    }, 0);
   badge.textContent = totalQuantity;

    document.getElementById("cartFloatText").textContent =
        isEnglish ? "My List" : "我的清单";

    document.getElementById("cartTitle").textContent =
        isEnglish ? "My Wishlist" : "我的想要清单";

    document.getElementById("cartClearBtn").textContent =
        isEnglish ? "Clear All" : "清空清单";

    document.getElementById("cartWhatsAppBtn").textContent =
        isEnglish ? "WhatsApp Enquiry" : "WhatsApp 询价";

    itemsArea.innerHTML = "";

    if (validItems.length === 0) {
       itemsArea.innerHTML = `
           <div class="cart-empty">
               ${isEnglish
               ? "Your list is currently empty."
               : "你的清单目前还是空的，快去挑选喜欢的商品吧！"}
           </div>
       `;
    }

    validItems.forEach(function (item) {
        const product = findCartProduct(item.id);
        const name = getProductText(product, "name");
        const price = getCartPrice(product);
        const subtotal = price * item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        const details = document.createElement("div");
        details.className = "cart-item-details";

        const title = document.createElement("strong");
        title.textContent = name;

        const unitPrice = document.createElement("small");
        unitPrice.textContent =
            (isEnglish ? "Unit price: " : "单价：") +
            (product.price || "RM 0.00");

        const subtotalText = document.createElement("small");
        subtotalText.textContent =
            (isEnglish ? "Subtotal: " : "小计：") +
            formatCartMoney(subtotal);

        details.append(title, unitPrice, subtotalText);

        const controls = document.createElement("div");
        controls.className = "cart-controls";

        controls.innerHTML = `
            <button type="button" data-action="minus">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="plus">+</button>
            <button type="button" data-action="remove">
                ${isEnglish ? "Delete" : "删除"}
            </button>
        `;
       
        controls.querySelector('[data-action="minus"]')
            .addEventListener("click", function () {
                changeCartQuantity(item.id, -1);
            });

        controls.querySelector('[data-action="plus"]')
            .addEventListener("click", function () {
                changeCartQuantity(item.id, 1);
            });

        controls.querySelector('[data-action="remove"]')
            .addEventListener("click", function () {
                removeCartProduct(item.id);
            });

        row.append(details, controls);
        itemsArea.appendChild(row);
    });

    totalArea.textContent =
        (isEnglish ? "Total: " : "商品总额：") +
        formatCartMoney(totalPrice);
}

// 清空购物清单
document.getElementById("cartClearBtn").addEventListener(
    "click",
    function () {
        shoppingCart = [];
        saveShoppingCart();
        renderShoppingCart();
    }
);

// 生成 WhatsApp 消息
document.getElementById("cartWhatsAppBtn").addEventListener(
    "click",
    function () {
        const lang = getCartLanguage();
        const isEnglish = lang === "en";

        const validItems = shoppingCart.filter(function (item) {
            return findCartProduct(item.id);
        });

        if (validItems.length === 0) {
            alert(isEnglish
                ? "Please add products to your list first."
                : "请先添加你想要的商品。");
            return;
        }

        let totalPrice = 0;

        let message = isEnglish
            ? "Hello! I am interested in these products:\n\n"
            : "你好！我想了解以下商品：\n\n";

        validItems.forEach(function (item, index) {
            const product = findCartProduct(item.id);
            const name = getProductText(product, "name");
            const price = getCartPrice(product);
            const subtotal = price * item.quantity;

            totalPrice += subtotal;

            message +=
                (index + 1) + ". " + name + "\n" +
                (isEnglish ? "Unit price: " : "单价：") +
                (product.price || "RM 0.00") + "\n" +
                (isEnglish ? "Quantity: " : "数量：") +
                item.quantity + "\n" +
                (isEnglish ? "Subtotal: " : "小计：") +
                formatCartMoney(subtotal) + "\n\n";
        });

        message +=
            (isEnglish ? "Total: " : "商品总额：") +
            formatCartMoney(totalPrice) + "\n\n";

        message += isEnglish
            ? "Please contact me for order confirmation. Thank you!"
            : "麻烦联系我确认订单，谢谢！";

        const whatsappURL =
            "https://wa.me/" + WHATSAPP_NUMBER +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");
    }
);

// 初始化购物清单
renderShoppingCart();
    
          /* ==========================================
       7. 显示商品卡片
       ========================================== */
   
    function renderProducts() {

        if (!productGrid) {
            console.error("找不到 productGrid。");
            return;
        }

        productGrid.innerHTML = "";

        var filteredProducts = [];

        // 根据品牌和分类筛选商品
        for (var i = 0; i < productData.length; i++) {

            var product = productData[i];

            var matchBrand =
                selectedBrand === "全部品牌" ||
                getBrand(product) === selectedBrand;

            var matchCategory =
                selectedCategory === "全部分类" ||
                getCategory(product) === selectedCategory;

            if (matchBrand && matchCategory) {
                filteredProducts.push(product);
            }

        }

        // 售罄商品自动排列到最后
        filteredProducts.sort(function (a, b) {
        return Number(!!a.soldOut) - Number(!!b.soldOut);
        });
       
        // 没有商品时显示提示
        if (filteredProducts.length === 0) {

            var emptyMessage = createElement(
                "p",
                "empty-message",
                "这个分类暂时没有商品。"
            );

            productGrid.appendChild(emptyMessage);

            return;

        }

        // 创建商品卡片
        for (var j = 0; j < filteredProducts.length; j++) {

            (function (product) {

                var card = createElement("div", "product-card");

               // 商品照片容器
               var imageWrap = createElement("div", "product-image-wrap");

               // 商品照片
               var image = createElement("img", "product-image");

               image.src = product.image || "";
               image.alt = product.name || "商品图片";
               image.loading = "lazy";

               imageWrap.appendChild(image);

                // 售罄标记
               if (product.soldOut === true) {
                    var soldOutBadge = createElement(
                        "div",
                        "sold-out-badge",
                        "SOLD OUT"
                );

                imageWrap.appendChild(soldOutBadge);
               }

                var info = createElement("div", "product-info");

                var brand = createElement(
                    "p",
                    "product-brand",
                    getBrand(product)
                );

                var name = createElement(
                    "h3",
                    "product-name",
                    getProductText(product,"name") || translate("randomProducts")
                );

                var category = createElement(
                    "p",
                    "product-category",
                    translateCategory(getCategory(product))
                );

                var price = createElement(
                    "p",
                    "product-price",
                    product.price || "价格请咨询"
                );

                var button = createElement(
                    "button",
                    "view-product-btn",
                    translate("viewDetails")
                );

                button.type = "button";

               // 加入购物清单按钮
              var addCartButton = createElement(
                  "button",
                  "add-cart-btn",
              getCartLanguage() === "en" ? "Add to List" : "加入清单"
              );

              addCartButton.type = "button";

              // 售罄商品禁止加入购物清单
         if (product.soldOut === true) {
              addCartButton.textContent = "SOLD OUT";
              addCartButton.disabled = true;
              addCartButton.classList.add("sold-out-button");
         }

              addCartButton.addEventListener("click", function (event) {
                  event.stopPropagation();
                  addToShoppingCart(product);
              });

                button.addEventListener("click", function () {
                    openProductModal(product);
                });

                card.addEventListener("click", function (event) {

                    if (event.target !== button) {
                        openProductModal(product);
                    }

                });

                info.appendChild(brand);
                info.appendChild(name);
                info.appendChild(category);
                info.appendChild(price);
                info.appendChild(button);
                info.appendChild(addCartButton);

                card.appendChild(imageWrap);
                card.appendChild(info);

                productGrid.appendChild(card);

            })(filteredProducts[j]);

        }

    }


    /* ==========================================
       8. 首页随机精选商品
       ========================================== */

    function renderRandomProducts() {

        if (!randomGrid) {
            console.warn("没有找到 randomGrid 随机商品区域。");
            return;
        }

        randomGrid.innerHTML = "";

        var randomProducts = shuffleArray(productData);

        randomProducts = randomProducts.slice(0, 3);

        for (var i = 0; i < randomProducts.length; i++) {

            (function (product) {

                var card = createElement("div", "random-card");

                var image = createElement("img", "random-image");

                image.src = product.image || "";
                image.alt = product.name || "精选商品";
                image.loading = "lazy";
                var name = createElement(
                    "h3",
                    "random-name",
                    product.name || "精选商品"
                );

                card.appendChild(image);
                card.appendChild(name);

                card.addEventListener("click", function () {
                    openProductModal(product);
                });

                randomGrid.appendChild(card);

            })(randomProducts[i]);

        }

    }


    /* ==========================================
       9. 联系方式
       ========================================== */

    function renderContact() {

        if (typeof CONTACT_INFO === "undefined") {
            return;
        }

        if (!Array.isArray(CONTACT_INFO)) {
            return;
        }

        var contactArea =
            document.getElementById("contactLinks") ||
            document.getElementById("contactInfo");

        if (!contactArea) {
            return;
        }

        contactArea.innerHTML = "";

        for (var i = 0; i < CONTACT_INFO.length; i++) {

            var contact = CONTACT_INFO[i];

            var link = document.createElement("a");

            link.className = "contact-link";

            link.textContent =
                contact.label || contact.type || contact.name || "联系我们";

            link.href = contact.url || contact.value || "#";

            if (link.href !== "#") {

                link.target = "_blank";

                link.rel = "noopener noreferrer";

            }

            contactArea.appendChild(link);

        }

    }


   // 监听语言切换
    document.addEventListener("languageChanged", function () {

        renderBrands();

        renderCategories();

        renderProducts();

        renderRandomProducts();

        renderContact();

    });
    
    // 网页首次打开时，自动显示品牌和商品
    renderBrands();
    renderCategories();
    renderProducts();
    renderRandomProducts();
    renderContact();

    console.log("FASHION SHOWCASE 网站初始化成功！");
    console.log("商品数量：" + productData.length);
    console.log("品牌数量：" + getAllBrands().length);

});
