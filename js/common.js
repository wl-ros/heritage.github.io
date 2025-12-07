// 全局通用交互（所有页面共用）
document.addEventListener('DOMContentLoaded', function() {
    // 1. 渲染导航栏
    renderHeader();
    // 2. 渲染页脚
    renderFooter();
    // 3. 图片懒加载
    utils.lazyLoadImages();
    // 4. 购物车数量更新
    updateCartCount();
});

// 渲染导航栏（根据当前页面高亮）
function renderHeader() {
    const header = utils.$('#header');
    if (!header) return;

    // 获取当前页面路径
    const currentPath = window.location.pathname.split('/').pop();

    header.innerHTML = `
        <div class="container header-container">
            <nav class="nav-menu">
                <ul>
                    <li><a href="index.html" class="${currentPath === 'index.html' ? 'active' : ''}">首页·非遗故事</a></li> 
                    <li><a href="skill-craftsman.html" class="${currentPath === 'skill-craftsman.html' ? 'active' : ''}">技艺展示</a></li>
                    <li><a href="diy-mall.html" class="${currentPath === 'diy-mall.html' ? 'active' : ''}">DIY体验·商品商城</a></li>
                    <li><a href="activity-about.html" class="${currentPath === 'activity-about.html' ? 'active' : ''}">活动动态·关于我们</a></li>
                </ul>
            </nav>
            <div class="header-buttons">
                <a href="diy-mall.html#product-mall" class="cart-btn">
                    <img src="assets/images/购物车.png" alt="购物车" style="height: 32px; width: auto; display: block; opacity: 1; visibility: visible;">
                    <span id="cart-count">0</span>
                </a>
                <a href="login.html" class="login-btn">登录</a>
            </div>
        </div>
    `;
}

// 渲染页脚
function renderFooter() {
    const footer = utils.$('#footer');
    if (!footer) return;

    footer.innerHTML = `
        <div class="container footer-container">
            <div class="footer-links">
                <div class="link-group">
                    <h4>快速链接</h4>
                    <ul>
                        <li><a href="index.html">首页·非遗故事</a></li>
                        <li><a href="skill-craftsman.html">技艺展示</a></li>
                        <li><a href="diy-mall.html">DIY体验·商品商城</a></li>
                        <li><a href="activity-about.html">活动动态·关于我们</a></li>
                    </ul>
                </div>
                <div class="link-group">
                    <h4>非遗技艺</h4>
                    <ul>
                        <li><a href="index.html#culture-miaoxiu">苗绣</a></li>
                        <li><a href="index.html#culture-zhijin">织锦</a></li>
                        <li><a href="index.html#culture-miaoyin">苗银</a></li>
                        <li><a href="index.html#culture-huazhu">花烛</a></li>
                    </ul>
                </div>
                <div class="link-group">
                    <h4>联系我们</h4>
                    <ul>
                        <li><span>📞</span> 电话：023-63831234</li>
                        <li><span>📧</span> 邮箱：tumiaoxinhuo@163.com</li>
                        <li><span>📍</span> 地址：重庆师范大学</li>
                    </ul>
                </div>
                <div class="link-group">
                    <h4>关注我们</h4>
                    <div class="wechat-qrcode">
                        <img src="images/wechat-qrcode.png" alt="微信小程序">
                        <p>微信小程序</p>
                    </div>
                </div>
            </div>
            <div class="footer-copyright">
                <p>© 2024 土苗薪火·渝东南韵 版权所有 | 渝ICP备12345678号</p>
            </div>
        </div>
    `;
}

// 更新购物车数量
function updateCartCount() {
    const cart = utils.getLocalStorage('cart') || [];
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
    const cartCountEl = utils.$('#cart-count');
    if (cartCountEl) cartCountEl.textContent = cartCount;
}