document.addEventListener('DOMContentLoaded', function() {
    // 1. 轮播图功能
    initBannerSlider();
    // 2. 反馈轮播功能
    initFeedbackSlider();
    // 3. 平滑滚动
    initSmoothScroll();
});

// 轮播图初始化
function initBannerSlider() {
    const bannerItems = utils.$$('.banner-item');
    const dots = utils.$$('.dot');
    const prevBtn = utils.$('.banner-prev');
    const nextBtn = utils.$('.banner-next');
    let currentIndex = 0;
    let slideInterval;

    // 切换轮播项
    function switchSlide(index) {
        bannerItems.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        bannerItems[index].classList.add('active');
        dots[index].classList.add('active');
        currentIndex = index;
    }

    // 自动轮播
// 轮播图初始化中的自动轮播部分（无需修改核心逻辑，确认以下代码正常即可）
function startAutoSlide() {
    slideInterval = setInterval(() => {
        // 关键：通过取余计算下一个索引，已兼容任意数量轮播项
        const nextIndex = (currentIndex + 1) % bannerItems.length; 
        switchSlide(nextIndex);
    }, 2000);
}

    // 左按钮点击事件
    prevBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        const prevIndex = (currentIndex - 1 + bannerItems.length) % bannerItems.length;
        switchSlide(prevIndex);
        startAutoSlide();
    });

    // 右按钮点击事件
    nextBtn.addEventListener('click', () => {
        clearInterval(slideInterval);
        const nextIndex = (currentIndex + 1) % bannerItems.length;
        switchSlide(nextIndex);
        startAutoSlide();
    });

    // 点击dots切换
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            switchSlide(parseInt(dot.dataset.index));
            startAutoSlide();
        });
    });

    // 鼠标悬停暂停轮播
    const banner = utils.$('.banner');
    banner.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    banner.addEventListener('mouseleave', () => {
        startAutoSlide();
    });

    // 启动自动轮播
    startAutoSlide();
}

// 反馈轮播初始化
function initFeedbackSlider() {
    const feedbackSlider = utils.$('.feedback-slider');
    const feedbackItems = utils.$$('.feedback-item');
    let isDragging = false;
    let startX;
    let scrollLeft;

    // 拖动功能
    feedbackSlider.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.pageX - feedbackSlider.offsetLeft;
        scrollLeft = feedbackSlider.scrollLeft;
        feedbackSlider.style.cursor = 'grabbing';
    });

    feedbackSlider.addEventListener('mouseleave', () => {
        isDragging = false;
        feedbackSlider.style.cursor = 'grab';
    });

    feedbackSlider.addEventListener('mouseup', () => {
        isDragging = false;
        feedbackSlider.style.cursor = 'grab';
    });

    feedbackSlider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - feedbackSlider.offsetLeft;
        const walk = (x - startX) * 2;
        feedbackSlider.scrollLeft = scrollLeft - walk;
    });

    // 初始光标样式
    feedbackSlider.style.cursor = 'grab';

    // 自动轮播（可选）
    let feedbackInterval = setInterval(() => {
        const itemWidth = feedbackItems[0].offsetWidth + 30; // 包含间距
        feedbackSlider.scrollLeft += itemWidth;
        if (feedbackSlider.scrollLeft >= feedbackSlider.scrollWidth - feedbackSlider.clientWidth) {
            feedbackSlider.scrollLeft = 0;
        }
    }, 5000);

    // 鼠标悬停暂停自动轮播
    feedbackSlider.addEventListener('mouseenter', () => {
        clearInterval(feedbackInterval);
    });

    feedbackSlider.addEventListener('mouseleave', () => {
        feedbackInterval = setInterval(() => {
            const itemWidth = feedbackItems[0].offsetWidth + 30;
            feedbackSlider.scrollLeft += itemWidth;
            if (feedbackSlider.scrollLeft >= feedbackSlider.scrollWidth - feedbackSlider.clientWidth) {
                feedbackSlider.scrollLeft = 0;
            }
        }, 5000);
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
}