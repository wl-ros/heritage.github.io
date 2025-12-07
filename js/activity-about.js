document.addEventListener('DOMContentLoaded', function() {
    // 1. 初始化活动筛选功能
    initActivityFilter();
    // 2. 绑定活动详情查看事件
    bindActivityDetailEvents();
    // 3. 绑定合作咨询表单提交事件
    bindCooperationFormEvent();
    // 4. 绑定加载更多活动事件
    bindLoadMoreActivities();
    // 5. 初始化模态框关闭功能
    initModals();
});

// 1. 初始化活动筛选功能
function initActivityFilter() {
    const filterBtns = utils.$$('.filter-btn');
    const activityCards = utils.$$('.activity-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterType = btn.dataset.type;

            // 更新按钮激活状态
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // 筛选活动卡片
            activityCards.forEach(card => {
                if (filterType === 'all' || card.dataset.type === filterType) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            // 懒加载当前显示的活动图片
            utils.lazyLoadImages();
        });
    });
}

// 2. 绑定活动详情查看事件
function bindActivityDetailEvents() {
    const viewDetailBtns = utils.$$('.view-activity-detail');
    const activityModal = utils.$('#activity-detail-modal');
    const activityDetailContent = utils.$('#activity-detail-content');

    // 活动详情数据
    const activityDetails = {
        1: {
            title: "2024年土家族织锦技艺体验日",
            img: "images/activities/activity1.jpg",
            type: "活动预告",
            time: "2024-12-15 09:00-16:00",
            location: "湘西永顺县织锦传习所",
            quota: "限30人",
            fee: "198元/人（含材料包、午餐）",
            host: "土苗薪火·渝东南韵非遗平台 + 永顺县文化局",
            instructor: "李桂芳（织锦省级传承人）",
            content: [
                "09:00-09:30 签到入场，领取材料包",
                "09:30-10:30 织锦文化讲解，传承人分享技艺故事",
                "10:30-12:00 基础针法教学（通经断纬入门）",
                "12:00-13:30 午餐休息",
                "13:30-15:30 动手制作小型织锦挂件（可带走）",
                "15:30-16:00 作品点评、合影留念"
            ],
            notes: [
                "无需基础，适合所有年龄段非遗爱好者",
                "材料包包含织锦基础工具、丝线、底布，无需额外准备",
                "请提前10分钟到场签到，迟到15分钟以上视为自动放弃",
                "如需取消预约，请至少提前3天联系客服，否则不予退款"
            ],
            isSignup: true
        },
        2: {
            title: "\"针尖上的史诗\"苗绣精品展",
            img: "images/activities/activity2.jpg",
            type: "进行中",
            time: "2024-11-01 至 2024-12-01（09:00-17:00，周一闭馆）",
            location: "湘西州民族文化园展览馆",
            quota: "不限人数",
            fee: "免费参观（需提前在公众号预约）",
            host: "湘西州文化旅游广电局 + 土苗薪火·渝东南韵非遗平台",
            curator: "王金花（苗绣国家级传承人）",
            content: [
                "精品展区：展出50余件苗绣珍品，涵盖打籽绣、辫绣、缠绣等多种工艺",
                "传承人工作室：每天10:00-11:30、14:30-16:00有传承人现场演示",
                "互动体验区：提供基础苗绣体验（15元/人，含材料）",
                "文创区：展出苗绣衍生文创产品，可现场购买"
            ],
            notes: [
                "参观需携带身份证，配合展馆安检",
                "展区内禁止拍照、触摸展品",
                "互动体验区需现场排队，先到先得",
                "团体参观（10人以上）需提前1天电话预约"
            ],
            isSignup: false
        },
        3: {
            title: "苗银锻造技艺 workshop",
            img: "images/activities/activity3.jpg",
            type: "往期回顾",
            time: "2024-10-20 09:00-16:00",
            location: "黔东南凯里市银饰工坊",
            quota: "25人参与",
            fee: "298元/人",
            host: "土苗薪火·渝东南韵非遗平台 + 凯里市非遗保护中心",
            instructor: "张世华（苗银国家级传承人）",
            content: [
                "苗银文化讲解与技艺展示",
                "苗银基础锻造工具使用教学",
                "亲手制作苗银戒指（含银料）",
                "传承人一对一指导，作品可带走"
            ],
            review: [
                "活动组织有序，张老师讲解细致，第一次体验苗银锻造就做出了满意的作品！",
                "材料很实在，全程有老师指导，新手也能轻松上手，推荐非遗爱好者参加～",
                "不仅学到了技艺，还了解了苗银背后的文化故事，收获满满！"
            ],
            isSignup: false
        },
        4: {
            title: "2025年湘西非遗文化节",
            img: "images/activities/activity4.jpg",
            type: "活动预告",
            time: "2025-01-10 至 2025-01-15（09:00-18:00）",
            location: "湘西州文化广场",
            quota: "不限人数",
            fee: "免费参与",
            host: "湘西州人民政府 + 湖南省文化和旅游厅",
            cohost: "土苗薪火·渝东南韵非遗平台等多家单位",
            content: [
                "非遗技艺展示区：苗绣、织锦、苗银、花烛等10余项非遗技艺现场展示",
                "传承人表演区：每天有3场传承人技艺表演，近距离感受非遗魅力",
                "非遗产品展销区：汇集各地非遗文创产品，可现场购买",
                "互动体验区：设置多个体验摊位，免费体验基础非遗技艺",
                "非遗论坛：邀请专家学者、传承人探讨非遗传承与创新"
            ],
            notes: [
                "活动免费开放，无需预约，直接入场",
                "建议穿着舒适鞋子，园区较大可分区参观",
                "现场设有餐饮区，提供当地特色美食",
                "停车需前往周边停车场，建议绿色出行"
            ],
            isSignup: false
        }
    };

    viewDetailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const activityId = btn.dataset.id;
            const activity = activityDetails[activityId];

            if (!activity) return;

            // 渲染活动详情内容
            let detailHtml = `
                <div class="activity-detail-header">
                    <div class="activity-detail-img">
                        <img src="${activity.img}" alt="${activity.title}">
                    </div>
                    <div class="activity-detail-title">
                        <h4>${activity.title}</h4>
                        <div class="activity-detail-meta">
                            <span><i class="icon-tag"></i> 活动类型：${activity.type}</span>
                            <span><i class="icon-calendar"></i> 活动时间：${activity.time}</span>
                            <span><i class="icon-location"></i> 活动地点：${activity.location}</span>
                            <span><i class="icon-people"></i> 参与人数：${activity.quota}</span>
                            <span><i class="icon-money"></i> 活动费用：${activity.fee}</span>
                            <span><i class="icon-organization"></i> 主办单位：${activity.host}</span>
                            ${activity.cohost ? `<span><i class="icon-organization"></i> 协办单位：${activity.cohost}</span>` : ''}
                            ${activity.instructor ? `<span><i class="icon-user"></i> 指导老师：${activity.instructor}</span>` : ''}
                            ${activity.curator ? `<span><i class="icon-user"></i> 策展人：${activity.curator}</span>` : ''}
                        </div>
                    </div>
                </div>
                <div class="activity-detail-content">
                    <h5>活动流程</h5>
                    <ul>
                        ${activity.content.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                    
                    ${activity.notes ? `
                        <h5>注意事项</h5>
                        <ul>
                            ${activity.notes.map(note => `<li>${note}</li>`).join('')}
                        </ul>
                    ` : ''}
                    
                    ${activity.review ? `
                        <h5>活动回顾</h5>
                        <div class="activity-review">
                            ${activity.review.map(rev => `<p class="review-item">${rev}</p>`).join('')}
                        </div>
                    ` : ''}
                </div>
            `;

            // 增加报名按钮（仅活动预告显示）
            if (activity.isSignup) {
                detailHtml += `
                    <div class="activity-detail-actions">
                        <button class="activity-signup-btn" data-id="${activityId}">立即报名参与</button>
                    </div>
                `;
            }

            activityDetailContent.innerHTML = detailHtml;
            activityModal.style.display = 'block';

            // 绑定报名按钮事件
            if (activity.isSignup) {
                bindActivitySignupEvent(activityId);
            }
        });
    });
}

// 绑定活动报名按钮事件
function bindActivitySignupEvent(activityId) {
    const signupBtn = utils.$('.activity-signup-btn');
    const successModal = utils.$('#coop-success-modal'); // 复用合作成功模态框

    signupBtn.addEventListener('click', () => {
        // 模拟报名成功
        successModal.querySelector('h3').textContent = '报名成功！';
        successModal.querySelector('p').textContent = '我们将在24小时内发送活动详情至您的手机，请保持电话畅通';
        successModal.style.display = 'block';

        // 关闭活动详情模态框
        utils.$('#activity-detail-modal').style.display = 'none';
    });
}

// 3. 绑定合作咨询表单提交事件
function bindCooperationFormEvent() {
    const coopForm = utils.$('#cooperation-form');
    const successModal = utils.$('#coop-success-modal');

    coopForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // 收集表单数据
        const formData = new FormData(coopForm);
        const coopData = {
            name: formData.get('coop-name'),
            phone: formData.get('coop-phone'),
            type: formData.get('coop-type'),
            message: formData.get('coop-message'),
            createTime: new Date().getTime()
        };

        // 保存到本地存储
        const cooperations = utils.getLocalStorage('cooperations') || [];
        cooperations.push({
            id: utils.generateId(),
            data: coopData
        });
        utils.setLocalStorage('cooperations', cooperations);

        // 重置表单
        coopForm.reset();

        // 显示成功模态框
        successModal.style.display = 'block';
    });
}

// 4. 绑定加载更多活动事件
function bindLoadMoreActivities() {
    const loadMoreBtn = utils.$('#load-more-activities');
    const activityContainer = utils.$('#activity-container');
    let isLoading = false;

    // 更多活动数据
    const moreActivities = [
        {
            id: 5,
            type: "past",
            title: "土家族花烛制作体验课",
            img: "images/activities/activity5.jpg",
            time: "2024-09-15 圆满结束",
            location: "湘西吉首市花烛工坊",
            quota: "20人参与",
            desc: "由花烛市级传承人陈秀莲授课，参与者学习了传统花烛制作工艺，亲手制作了吉祥花烛，感受了土家族花烛文化的独特魅力。",
            tag: "往期回顾"
        },
        {
            id: 6,
            type: "upcoming",
            title: "苗绣文创设计工作坊",
            img: "images/activities/activity6.jpg",
            time: "2025-02-20 09:00-17:00",
            location: "长沙非遗展示中心",
            quota: "限25人",
            desc: "邀请苗绣传承人与设计师共同授课，探索苗绣元素在现代文创产品中的应用，适合设计师、文创从业者及非遗爱好者参与。",
            tag: "活动预告"
        }
    ];

    loadMoreBtn.addEventListener('click', () => {
        if (isLoading) return;

        isLoading = true;
        loadMoreBtn.textContent = '加载中...';
        loadMoreBtn.disabled = true;

        // 模拟加载延迟
        setTimeout(() => {
            moreActivities.forEach(activity => {
                const activityCard = document.createElement('div');
                activityCard.className = `activity-card`;
                activityCard.dataset.type = activity.type;
                activityCard.dataset.id = activity.id;

                activityCard.innerHTML = `
                    <div class="activity-img">
                        <img data-src="${activity.img}" alt="${activity.title}">
                        <span class="activity-tag ${activity.type === 'past' ? 'past' : ''}">${activity.tag}</span>
                    </div>
                    <div class="activity-info">
                        <h4>${activity.title}</h4>
                        <div class="activity-meta">
                            <span><i class="icon-calendar"></i> ${activity.time}</span>
                            <span><i class="icon-location"></i> ${activity.location}</span>
                            <span><i class="icon-people"></i> ${activity.quota}</span>
                        </div>
                        <p class="activity-desc">${activity.desc}</p>
                        <button class="btn btn-outline view-activity-detail" data-id="${activity.id}">查看详情</button>
                    </div>
                `;

                activityContainer.appendChild(activityCard);
            });

            // 重新绑定详情按钮事件
            bindActivityDetailEvents();
            // 懒加载新图片
            utils.lazyLoadImages();

            // 恢复按钮状态
            loadMoreBtn.textContent = '已加载全部活动';
            loadMoreBtn.disabled = true;
            loadMoreBtn.style.backgroundColor = '#6c757d';
            loadMoreBtn.style.borderColor = '#6c757d';

            isLoading = false;
        }, 1500);
    });
}

// 5. 初始化模态框关闭功能
function initModals() {
    // 关闭模态框
    utils.$$('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            utils.$$('.modal').forEach(modal => {
                modal.style.display = 'none';
            });

            // 重置成功模态框文本
            const successModal = utils.$('#coop-success-modal');
            successModal.querySelector('h3').textContent = '咨询提交成功！';
            successModal.querySelector('p').textContent = '我们将在3个工作日内与您联系，洽谈合作详情';
        });
    });

    // 点击遮罩关闭
    utils.$$('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.closest('.modal').style.display = 'none';

                // 重置成功模态框文本
                const successModal = utils.$('#coop-success-modal');
                successModal.querySelector('h3').textContent = '咨询提交成功！';
                successModal.querySelector('p').textContent = '我们将在3个工作日内与您联系，洽谈合作详情';
            }
        });
    });
}