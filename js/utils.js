// 全局工具函数库（所有页面共用）
const utils = {
    // 1. DOM操作
    $: function(selector) {
        return document.querySelector(selector);
    },
    $$: function(selector) {
        return document.querySelectorAll(selector);
    },

    // 2. 本地存储操作（持久化数据）
    getLocalStorage: function(key) {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    },
    setLocalStorage: function(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    removeLocalStorage: function(key) {
        localStorage.removeItem(key);
    },

    // 3. 生成唯一ID（用于订单、作品、反馈等）
    generateId: function() {
        return Date.now() + Math.floor(Math.random() * 1000);
    },

    // 4. 图片懒加载（渐变显示）
    lazyLoadImages: function() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            img.onload = function() {
                img.style.opacity = 1; // 加载完成后显示
            };
            img.style.opacity = 0;
            img.style.transition = 'opacity 0.5s ease';
        });
    },

    // 5. 日期格式化
    formatDate: function(date) {
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    },

    // 6. 价格格式化（保留两位小数）
    formatPrice: function(price) {
        return parseFloat(price).toFixed(2);
    },

    // 7. 倒计时计算（活动倒计时）
    calculateCountdown: function(targetDate) {
        const now = new Date();
        const target = new Date(targetDate);
        const diffTime = target - now;
        if (diffTime <= 0) return '已开始';
        
        const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        return `距开始 ${days}天${hours}小时`;
    },

    // 8. 模态框创建（通用）
    createModal: function(title, content, callback) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.7);
            backdrop-filter: blur(3px);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        `;

        modal.innerHTML = `
            <div class="modal-content" style="background-color: white; border-radius: var(--border-radius); width: 90%; max-width: 500px; padding: 30px; border: 1px solid var(--border-color);">
                <div class="modal-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color);">
                    <h3 style="margin: 0; color: var(--secondary-color); font-family: 'Noto Serif SC', serif;">${title}</h3>
                    <button class="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-medium);">&times;</button>
                </div>
                <div class="modal-body">${content}</div>
                <div class="modal-footer" style="margin-top: 25px; text-align: right;">
                    <button class="btn btn-secondary close-modal" style="margin-right: 10px;">取消</button>
                    <button class="btn btn-primary confirm-modal">确认</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // 关闭模态框
        const closeBtns = modal.querySelectorAll('.close-modal');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                document.body.removeChild(modal);
            });
        });

        // 确认按钮回调
        const confirmBtn = modal.querySelector('.confirm-modal');
        confirmBtn.addEventListener('click', () => {
            callback && callback();
            document.body.removeChild(modal);
        });

        return modal;
    },

    // 9. 星级评分渲染
    renderRating: function(rating) {
        return '★'.repeat(rating) + '☆'.repeat(5 - rating);
    }
};