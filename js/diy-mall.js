document.addEventListener('DOMContentLoaded', function() {
    // 1. 初始化DIY画布功能
    initDIYCanvas();
    // 2. 加载商品数据
    loadProducts();
    // 3. 初始化购物车功能
    initCart();
    // 4. 加载我的作品
    loadMyWorks();
    // 5. 初始化模态框功能
    initModals();
    // 6. 初始化模板系统
    initTemplateSystem();
});

// 全局状态
const state = {
    currentDIYType: 'embroidery',
    embroideryConfig: {
        stitch: 'flat',
        color: '#E63946',
        lineWidth: 2,
        isDrawing: false,
        lastPoint: null
    },
    weavingConfig: {
        thread: 'warp',
        color: '#000000',
        density: 10,
        isDrawing: false
    },
    silverConfig: {
        element: 'base',
        texture: 'smooth',
        jewelry: 'pendant'
    },
    candleConfig: {
        candleColor: '#FFFFFF',
        decoration: 'dragon',
        size: 'medium'
    },
    cart: utils.getLocalStorage('cart') || []
};

// 模板数据
const templateData = {
    embroidery: [
        { id: 1, name: "蝴蝶纹", type: "embroidery", template: "butterfly", img: "assets/images/jiyishow/蝴蝶妈妈纹.png" },
        { id: 2, name: "迁徙河纹", type: "embroidery", template: "river", img: "assets/images/jiyishow/迁徙河纹.png" },
        { id: 3, name: "龙纹", type: "embroidery", template: "dragon", img: "assets/images/jiyishow/龙纹.png" },
        { id: 4, name: "花卉纹", type: "embroidery", template: "flower", img: "assets/images/jiyishow/花卉纹.png" }
    ],
    weaving: [
        { id: 1, name: "四十八勾", type: "weaving", template: "hook", img: "assets/images/jiyishow/四十八勾.png" },
        { id: 2, name: "万字纹", type: "weaving", template: "swastika", img: "assets/images/jiyishow/万字纹.png" },
        { id: 3, name: "动物纹", type: "weaving", template: "animal", img: "assets/images/jiyishow/动物纹.png" },
        { id: 4, name: "几何纹", type: "weaving", template: "geometric", img: "assets/images/jiyishow/几何纹.png" }
    ],
    silver: [
        { id: 1, name: "苗族银冠", type: "silver", template: "crown", img: "assets/images/jiyishow/苗族银冠.png" },
        { id: 2, name: "百鸟朝凤项圈", type: "silver", template: "necklace", img: "assets/images/jiyishow/百鸟朝凤项圈.png" },
        { id: 3, name: "生活器具", type: "silver", template: "utensil", img: "assets/images/jiyishow/生活器具类.png" },
        { id: 4, name: "银锁", type: "silver", template: "lock", img: "assets/images/jiyishow/长命百岁银锁.png" }
    ],
    candle: [
        { id: 1, name: "婚庆花烛", type: "candle", template: "wedding", img: "assets/images/jiyishow/婚庆花烛.png" },
        { id: 2, name: "节日花烛", type: "candle", template: "festival", img: "assets/images/jiyishow/节日花烛.png" },
        { id: 3, name: "龙凤花烛", type: "candle", template: "dragon-phoenix", img: "assets/images/jiyishow/龙凤花烛.png" },
        { id: 4, name: "四季花烛", type: "candle", template: "seasons", img: "assets/images/jiyishow/四季花烛.png" }
    ]
};

// 初始化模板系统
function initTemplateSystem() {
    // 初始加载苗绣模板
    loadTemplates('embroidery');
}

// 加载对应类型的模板
function loadTemplates(type) {
    const templateListEl = utils.$('.template-list');
    const templates = templateData[type] || [];
    
    let html = '';
    templates.forEach(template => {
        html += `
            <div class="template-item" data-type="${template.type}" data-template="${template.template}">
                <img data-src="${template.img}" alt="${template.name}">
                <span>${template.name}</span>
            </div>
        `;
    });
    templateListEl.innerHTML = html;
    utils.lazyLoadImages();
    
    // 绑定模板点击事件
    bindTemplateEvents();
}

// 绑定模板事件
function bindTemplateEvents() {
    const templateItems = utils.$$('.template-item');
    templateItems.forEach(item => {
        item.addEventListener('click', function() {
            const templateType = this.dataset.type;
            const templateName = this.dataset.template;
            
            // 如果当前类型与模板类型不同，先切换类型
            if (templateType !== state.currentDIYType) {
                const targetTypeItem = utils.$(`.type-item[data-type="${templateType}"]`);
                if (targetTypeItem) {
                    targetTypeItem.click();
                }
            }
            
            // 加载模板到画布
            loadTemplateToCanvas(templateType, templateName);
        });
    });
}

// 加载模板到画布
function loadTemplateToCanvas(type, templateName) {
    const canvas = getCurrentCanvas();
    const ctx = canvas.getContext('2d');
    
    if (!canvas || !ctx) return;
    
    // 清空画布
    initCanvasBackground(ctx, canvas.width, canvas.height);
    
    // 根据模板类型绘制不同的引导图案
    switch(type) {
        case 'embroidery':
            drawEmbroideryGuide(ctx, canvas.width, canvas.height, templateName);
            break;
        case 'weaving':
            drawWeavingGuide(ctx, canvas.width, canvas.height, templateName);
            break;
        case 'silver':
            drawSilverGuide(ctx, canvas.width, canvas.height, templateName);
            break;
        case 'candle':
            drawCandleGuide(ctx, canvas.width, canvas.height, templateName);
            break;
    }
}

// 绘制苗绣引导图案
function drawEmbroideryGuide(ctx, width, height, templateName) {
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    
    switch(templateName) {
        case 'butterfly':
            // 绘制蝴蝶轮廓
            drawButterflyOutline(ctx, width/2, height/2, 150);
            break;
        case 'river':
            // 绘制河流波浪
            drawRiverWaves(ctx, width, height);
            break;
        case 'dragon':
            // 绘制龙形轮廓
            drawDragonOutline(ctx, width/2, height/2, 200);
            break;
        case 'flower':
            // 绘制花卉轮廓
            drawFlowerOutline(ctx, width/2, height/2, 120);
            break;
    }
    
    ctx.setLineDash([]);
}

// 绘制织锦引导图案
function drawWeavingGuide(ctx, width, height, templateName) {
    ctx.strokeStyle = 'rgba(43, 52, 103, 0.3)';
    ctx.lineWidth = 1;
    
    switch(templateName) {
        case 'hook':
            // 绘制四十八勾图案
            drawHookPattern(ctx, width/2, height/2, 180);
            break;
        case 'swastika':
            // 绘制万字纹
            drawSwastikaPattern(ctx, width/2, height/2, 160);
            break;
        case 'animal':
            // 绘制动物轮廓
            drawAnimalOutline(ctx, width/2, height/2, 150);
            break;
        case 'geometric':
            // 绘制几何图案
            drawGeometricPattern(ctx, width, height);
            break;
    }
}

// 绘制苗银引导图案
function drawSilverGuide(ctx, width, height, templateName) {
    ctx.strokeStyle = 'rgba(192, 192, 192, 0.5)';
    ctx.lineWidth = 2;
    
    switch(templateName) {
        case 'crown':
            drawSilverCrownOutline(ctx, width/2, height/3, 200);
            break;
        case 'necklace':
            drawNecklaceOutline(ctx, width/2, height/2, 180);
            break;
        case 'utensil':
            drawUtensilOutline(ctx, width/2, height/2, 150);
            break;
        case 'lock':
            drawLockOutline(ctx, width/2, height/2, 120);
            break;
    }
}

// 绘制花烛引导图案
function drawCandleGuide(ctx, width, height, templateName) {
    ctx.strokeStyle = 'rgba(139, 69, 19, 0.4)';
    ctx.lineWidth = 2;
    
    switch(templateName) {
        case 'wedding':
            drawWeddingCandleOutline(ctx, width/2, height/2, 100);
            break;
        case 'festival':
            drawFestivalCandleOutline(ctx, width/2, height/2, 120);
            break;
        case 'dragon-phoenix':
            drawDragonPhoenixOutline(ctx, width/2, height/2, 180);
            break;
        case 'seasons':
            drawSeasonsCandleOutline(ctx, width/2, height/2, 140);
            break;
    }
}

// 各种图案绘制函数
function drawButterflyOutline(ctx, x, y, size) {
    ctx.beginPath();
    // 简化的蝴蝶轮廓
    ctx.ellipse(x, y, size/3, size/2, 0, 0, Math.PI * 2);
    ctx.ellipse(x - size/2, y, size/4, size/3, -Math.PI/6, 0, Math.PI * 2);
    ctx.ellipse(x + size/2, y, size/4, size/3, Math.PI/6, 0, Math.PI * 2);
    ctx.stroke();
}

function drawRiverWaves(ctx, width, height) {
    ctx.beginPath();
    for (let i = 0; i < width; i += 40) {
        ctx.moveTo(i, height/2 + Math.sin(i/30) * 30);
        ctx.lineTo(i + 20, height/2 + Math.sin((i+20)/30) * 30);
    }
    ctx.stroke();
}

function drawDragonOutline(ctx, x, y, size) {
    ctx.beginPath();
    // 简化的龙形
    ctx.moveTo(x - size/2, y);
    ctx.bezierCurveTo(x - size/3, y - size/3, x, y - size/2, x + size/2, y);
    ctx.bezierCurveTo(x, y + size/3, x - size/3, y + size/3, x - size/2, y);
    ctx.stroke();
}

function drawFlowerOutline(ctx, x, y, size) {
    ctx.beginPath();
    // 五瓣花
    for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5;
        const petalX = x + Math.cos(angle) * size/2;
        const petalY = y + Math.sin(angle) * size/2;
        if (i === 0) {
            ctx.moveTo(petalX, petalY);
        } else {
            ctx.lineTo(petalX, petalY);
        }
    }
    ctx.closePath();
    ctx.stroke();
}

function drawHookPattern(ctx, x, y, size) {
    // 简化的勾纹
    for (let i = 0; i < 8; i++) {
        const angle = (i * 2 * Math.PI) / 8;
        const hookX = x + Math.cos(angle) * size/3;
        const hookY = y + Math.sin(angle) * size/3;
        
        ctx.beginPath();
        ctx.moveTo(hookX, hookY);
        ctx.lineTo(hookX + Math.cos(angle) * 20, hookY + Math.sin(angle) * 20);
        ctx.lineTo(hookX + Math.cos(angle + Math.PI/4) * 15, hookY + Math.sin(angle + Math.PI/4) * 15);
        ctx.stroke();
    }
}

function drawSwastikaPattern(ctx, x, y, size) {
    ctx.beginPath();
    const armSize = size/4;
    // 绘制万字纹
    ctx.moveTo(x - armSize, y - armSize);
    ctx.lineTo(x + armSize, y - armSize);
    ctx.lineTo(x + armSize, y + armSize);
    ctx.lineTo(x - armSize, y + armSize);
    ctx.lineTo(x - armSize, y - armSize);
    
    ctx.moveTo(x, y - armSize);
    ctx.lineTo(x, y + armSize);
    ctx.moveTo(x - armSize, y);
    ctx.lineTo(x + armSize, y);
    ctx.stroke();
}

function drawAnimalOutline(ctx, x, y, size) {
    // 简化的动物轮廓
    ctx.beginPath();
    ctx.ellipse(x, y, size/3, size/2, 0, 0, Math.PI * 2);
    ctx.stroke();
}

function drawGeometricPattern(ctx, width, height) {
    // 网格图案
    ctx.beginPath();
    for (let x = 0; x < width; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += 40) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
    }
    ctx.stroke();
}

function drawSilverCrownOutline(ctx, x, y, size) {
    ctx.beginPath();
    // 简化的银冠轮廓
    ctx.moveTo(x - size/2, y);
    ctx.lineTo(x - size/3, y - size/2);
    ctx.lineTo(x + size/3, y - size/2);
    ctx.lineTo(x + size/2, y);
    ctx.closePath();
    ctx.stroke();
}

function drawNecklaceOutline(ctx, x, y, size) {
    ctx.beginPath();
    // 项圈轮廓
    ctx.arc(x, y, size/2, 0, Math.PI * 2);
    ctx.stroke();
}

function drawUtensilOutline(ctx, x, y, size) {
    // 器具轮廓
    ctx.beginPath();
    ctx.rect(x - size/3, y - size/4, size/1.5, size/2);
    ctx.stroke();
}

function drawLockOutline(ctx, x, y, size) {
    ctx.beginPath();
    // 锁形轮廓
    ctx.rect(x - size/4, y - size/3, size/2, size/1.5);
    ctx.stroke();
}

function drawWeddingCandleOutline(ctx, x, y, height) {
    ctx.beginPath();
    // 婚庆花烛轮廓
    ctx.moveTo(x - 20, y);
    ctx.lineTo(x - 20, y - height);
    ctx.lineTo(x + 20, y - height);
    ctx.lineTo(x + 20, y);
    ctx.stroke();
}

function drawFestivalCandleOutline(ctx, x, y, height) {
    ctx.beginPath();
    // 节日花烛轮廓
    ctx.moveTo(x - 15, y);
    ctx.lineTo(x - 25, y - height);
    ctx.lineTo(x + 25, y - height);
    ctx.lineTo(x + 15, y);
    ctx.closePath();
    ctx.stroke();
}

function drawDragonPhoenixOutline(ctx, x, y, size) {
    // 龙凤轮廓
    drawDragonOutline(ctx, x - size/4, y, size/2);
    drawDragonOutline(ctx, x + size/4, y, size/2);
}

function drawSeasonsCandleOutline(ctx, x, y, height) {
    // 四季花烛轮廓
    for (let i = 0; i < 4; i++) {
        const candleX = x - 60 + i * 40;
        ctx.beginPath();
        ctx.moveTo(candleX - 8, y);
        ctx.lineTo(candleX - 12, y - height);
        ctx.lineTo(candleX + 12, y - height);
        ctx.lineTo(candleX + 8, y);
        ctx.closePath();
        ctx.stroke();
    }
}

// 获取当前画布
function getCurrentCanvas() {
    switch(state.currentDIYType) {
        case 'embroidery': return utils.$('#embroidery-canvas');
        case 'weaving': return utils.$('#weaving-canvas');
        case 'silver': return utils.$('#silver-canvas');
        case 'candle': return utils.$('#candle-canvas');
        default: return utils.$('#embroidery-canvas');
    }
}

// 1. 初始化DIY画布
function initDIYCanvas() {
    // 获取画布和上下文
    const embroideryCanvas = utils.$('#embroidery-canvas');
    const weavingCanvas = utils.$('#weaving-canvas');
    const silverCanvas = utils.$('#silver-canvas');
    const candleCanvas = utils.$('#candle-canvas');
    
    const embroideryCtx = embroideryCanvas.getContext('2d');
    const weavingCtx = weavingCanvas.getContext('2d');
    const silverCtx = silverCanvas.getContext('2d');
    const candleCtx = candleCanvas.getContext('2d');

    // 初始化画布背景
    initCanvasBackground(embroideryCtx, 800, 600);
    initCanvasBackground(weavingCtx, 800, 600);
    initCanvasBackground(silverCtx, 800, 600);
    initCanvasBackground(candleCtx, 800, 600);

    // DIY类型切换
    const typeItems = utils.$$('.type-item');
    typeItems.forEach(item => {
        item.addEventListener('click', function() {
            // 更新激活状态
            typeItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // 切换显示的画布和工具
            state.currentDIYType = this.dataset.type;
            
            // 隐藏所有画布和工具
            embroideryCanvas.style.display = 'none';
            weavingCanvas.style.display = 'none';
            silverCanvas.style.display = 'none';
            candleCanvas.style.display = 'none';
            
            utils.$('.embroidery-tools').style.display = 'none';
            utils.$('.weaving-tools').style.display = 'none';
            utils.$('.silver-tools').style.display = 'none';
            utils.$('.candle-tools').style.display = 'none';
            
            // 显示当前类型的画布和工具
            switch(state.currentDIYType) {
                case 'embroidery':
                    embroideryCanvas.style.display = 'block';
                    utils.$('.embroidery-tools').style.display = 'block';
                    break;
                case 'weaving':
                    weavingCanvas.style.display = 'block';
                    utils.$('.weaving-tools').style.display = 'block';
                    break;
                case 'silver':
                    silverCanvas.style.display = 'block';
                    utils.$('.silver-tools').style.display = 'block';
                    break;
                case 'candle':
                    candleCanvas.style.display = 'block';
                    utils.$('.candle-tools').style.display = 'block';
                    break;
            }
            
            // 加载对应类型的模板
            loadTemplates(state.currentDIYType);
        });
    });

    // 苗绣工具配置
    const stitchBtns = utils.$$('.stitch-options .tool-btn');
    stitchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            stitchBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.embroideryConfig.stitch = btn.dataset.stitch;
        });
    });

    // 颜色选择
    const colorBtns = utils.$$('.color-btn');
    colorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const parentGroup = this.closest('.tool-options');
            parentGroup.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (state.currentDIYType === 'embroidery') {
                state.embroideryConfig.color = this.dataset.color;
            } else if (state.currentDIYType === 'weaving') {
                state.weavingConfig.color = this.dataset.color;
            }
        });
    });

    // 线宽选择
    const widthBtns = utils.$$('.line-width-options .tool-btn');
    widthBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            widthBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.embroideryConfig.lineWidth = parseInt(btn.dataset.width);
        });
    });

    // 织锦工具配置
    const threadBtns = utils.$$('.thread-options .tool-btn');
    threadBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            threadBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.weavingConfig.thread = btn.dataset.thread;
        });
    });

    // 密度选择
    const densityBtns = utils.$$('.density-options .tool-btn');
    densityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            densityBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.weavingConfig.density = parseInt(btn.dataset.density);
        });
    });

    // 苗银工具配置
    const elementBtns = utils.$$('.element-options .tool-btn');
    elementBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            elementBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.silverConfig.element = this.dataset.element;
        });
    });

    const textureBtns = utils.$$('.texture-options .texture-btn');
    textureBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            textureBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.silverConfig.texture = this.dataset.texture;
        });
    });

    const jewelryBtns = utils.$$('.jewelry-options .jewelry-btn');
    jewelryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            jewelryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.silverConfig.jewelry = this.dataset.jewelry;
        });
    });

    // 花烛工具配置
    const candleColorBtns = utils.$$('.candle-color-options .candle-color-btn');
    candleColorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            candleColorBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.candleConfig.candleColor = this.dataset.candleColor;
        });
    });

    const decorationBtns = utils.$$('.decoration-options .decoration-btn');
    decorationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            decorationBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.candleConfig.decoration = this.dataset.decoration;
        });
    });

    const sizeBtns = utils.$$('.size-options .size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            sizeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            state.candleConfig.size = this.dataset.size;
        });
    });

    // 苗绣画布绘制逻辑
    initEmbroideryDrawing(embroideryCanvas, embroideryCtx);

    // 织锦画布绘制逻辑
    initWeavingDrawing(weavingCanvas, weavingCtx);

    // 苗银画布绘制逻辑
    initSilverDrawing(silverCanvas, silverCtx);

    // 花烛画布绘制逻辑
    initCandleDrawing(candleCanvas, candleCtx);

    // 清空画布
    utils.$('#clear-canvas').addEventListener('click', () => {
        const canvas = getCurrentCanvas();
        const ctx = canvas.getContext('2d');
        initCanvasBackground(ctx, canvas.width, canvas.height);
    });

    // 保存作品
    utils.$('#save-design').addEventListener('click', () => {
        const canvas = getCurrentCanvas();
        const designName = `${getDIYTypeName(state.currentDIYType)}作品_${new Date().toLocaleDateString()}`;
        
        const designUrl = canvas.toDataURL('image/png');
        
        const work = {
            id: utils.generateId(),
            name: designName,
            type: state.currentDIYType,
            url: designUrl,
            createTime: new Date().getTime()
        };
        
        const myWorks = utils.getLocalStorage('myWorks') || [];
        myWorks.unshift(work);
        utils.setLocalStorage('myWorks', myWorks);
        
        loadMyWorks();
        utils.$('#save-success-modal').style.display = 'block';
    });

    // 分享作品
    utils.$('#share-design').addEventListener('click', () => {
        utils.$('#share-modal').style.display = 'block';
    });

    utils.$('.share-btn.copy').addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('链接复制成功！');
            utils.$('#share-modal').style.display = 'none';
        }).catch(err => {
            console.error('复制失败：', err);
            alert('复制失败，请手动复制链接');
        });
    });

    utils.$$('.share-btn:not(.copy)').forEach(btn => {
        btn.addEventListener('click', () => {
            alert(`已分享到${btn.textContent.trim()}！`);
            utils.$('#share-modal').style.display = 'none';
        });
    });
}

// 获取DIY类型名称
function getDIYTypeName(type) {
    const names = {
        embroidery: '苗绣',
        weaving: '织锦',
        silver: '苗银',
        candle: '花烛'
    };
    return names[type] || '非遗';
}

// 初始化画布背景
function initCanvasBackground(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, width, height);
    
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    
    for (let y = 0; y <= height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    
    for (let x = 0; x <= width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
}

// 初始化苗绣绘制逻辑
function initEmbroideryDrawing(canvas, ctx) {
    const config = state.embroideryConfig;

    canvas.addEventListener('mousedown', (e) => {
        config.isDrawing = true;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        config.lastPoint = { x, y };
        
        if (config.stitch === 'seed') {
            drawSeedStitch(ctx, x, y, config.color, config.lineWidth);
        }
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!config.isDrawing) return;
        
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (config.stitch === 'flat') {
            drawFlatStitch(ctx, config.lastPoint.x, config.lastPoint.y, x, y, config.color, config.lineWidth);
        } else if (config.stitch === 'chain') {
            drawChainStitch(ctx, config.lastPoint.x, config.lastPoint.y, x, y, config.color, config.lineWidth);
        } else if (config.stitch === 'satin') {
            drawSatinStitch(ctx, config.lastPoint.x, config.lastPoint.y, x, y, config.color, config.lineWidth);
        }
        
        config.lastPoint = { x, y };
    });

    ['mouseup', 'mouseleave'].forEach(event => {
        canvas.addEventListener(event, () => {
            config.isDrawing = false;
            config.lastPoint = null;
        });
    });
}

// 绘制平针绣
function drawFlatStitch(ctx, x1, y1, x2, y2, color, lineWidth) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();
}

// 绘制锁链绣
function drawChainStitch(ctx, x1, y1, x2, y2, color, lineWidth) {
    const distance = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const steps = Math.max(3, Math.floor(distance / 10));
    
    for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const tNext = (i + 1) / steps;
        const currentX = x1 + (x2 - x1) * t;
        const currentY = y1 + (y2 - y1) * t;
        const nextX = x1 + (x2 - x1) * tNext;
        const nextY = y1 + (y2 - y1) * tNext;
        
        ctx.beginPath();
        ctx.arc(currentX, currentY, lineWidth, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        
        if (i < steps - 1) {
            ctx.beginPath();
            ctx.moveTo(currentX, currentY);
            ctx.lineTo(nextX, nextY);
            ctx.strokeStyle = color;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
        }
    }
}

// 绘制打籽绣
function drawSeedStitch(ctx, x, y, color, lineWidth) {
    const radius = lineWidth * 1.5;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth / 2;
    ctx.stroke();
}

// 绘制缎面绣
function drawSatinStitch(ctx, x1, y1, x2, y2, color, lineWidth) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(angle);
    
    ctx.fillStyle = color;
    ctx.fillRect(0, -lineWidth/2, length, lineWidth);
    
    ctx.restore();
}

// 初始化织锦绘制逻辑
function initWeavingDrawing(canvas, ctx) {
    const config = state.weavingConfig;

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (config.thread === 'warp') {
            const gridX = Math.round(x / 20) * 20;
            drawWarpThread(ctx, gridX, 0, gridX, canvas.height, config.color, config.density);
        } else {
            const gridY = Math.round(y / 20) * 20;
            drawWeftThread(ctx, 0, gridY, canvas.width, gridY, config.color, config.density);
        }
    });
}

// 绘制经线
function drawWarpThread(ctx, x1, y1, x2, y2, color, density) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    
    const step = 40 / density;
    for (let y = y1; y <= y2; y += step) {
        ctx.beginPath();
        ctx.arc(x1, y, 1, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }
}

// 绘制纬线
function drawWeftThread(ctx, x1, y1, x2, y2, color, density) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    
    const step = 40 / density;
    for (let x = x1; x <= x2; x += step) {
        ctx.beginPath();
        ctx.arc(x, y1, 1, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
    }
}

// 初始化苗银绘制逻辑
function initSilverDrawing(canvas, ctx) {
    canvas.addEventListener('click', function(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        switch(state.silverConfig.element) {
            case 'base':
                drawSilverBase(ctx, x, y);
                break;
            case 'pattern':
                drawSilverPattern(ctx, x, y);
                break;
            case 'border':
                drawSilverBorder(ctx, x, y);
                break;
        }
    });
}

function drawSilverBase(ctx, x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(192, 192, 192, 0.7)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(128, 128, 128, 0.9)';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawSilverPattern(ctx, x, y) {
    const patterns = ['circle', 'square', 'diamond', 'star'];
    const pattern = patterns[Math.floor(Math.random() * patterns.length)];
    
    ctx.beginPath();
    switch(pattern) {
        case 'circle':
            ctx.arc(x, y, 15, 0, Math.PI * 2);
            break;
        case 'square':
            ctx.rect(x - 10, y - 10, 20, 20);
            break;
        case 'diamond':
            ctx.moveTo(x, y - 15);
            ctx.lineTo(x + 15, y);
            ctx.lineTo(x, y + 15);
            ctx.lineTo(x - 15, y);
            ctx.closePath();
            break;
        case 'star':
            drawStar(ctx, x, y, 5, 15, 8);
            break;
    }
    
    ctx.fillStyle = 'rgba(192, 192, 192, 0.8)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(128, 128, 128, 0.9)';
    ctx.lineWidth = 1;
    ctx.stroke();
}

function drawSilverBorder(ctx, x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 40, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(192, 192, 192, 0.9)';
    ctx.lineWidth = 3;
    ctx.stroke();
}

// 初始化花烛绘制逻辑
function initCandleDrawing(canvas, ctx) {
    canvas.addEventListener('click', function(e) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        drawCandleDecoration(ctx, x, y);
    });
}

function drawCandleDecoration(ctx, x, y) {
    const colors = {
        dragon: '#DC2626',
        phoenix: '#F59E0B',
        flower: '#10B981',
        cloud: '#3B82F6'
    };
    
    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);
    ctx.fillStyle = colors[state.candleConfig.decoration] || '#DC2626';
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    
    for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        ctx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        ctx.lineTo(x, y);
        rot += step;
    }
    
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
}

// 2. 加载商品数据
function loadProducts() {
    const products = [
        {
            id: 1,
            name: "苗绣蝴蝶纹书签",
            desc: "传统苗绣工艺，手工刺绣蝴蝶纹样，精致实用",
            price: 89.00,
            type: "embroidery",
            img: "assets/images/shangpin/苗绣蝴蝶纹书签.png"
        },
        {
            id: 2,
            name: "土家族织锦钱包",
            desc: "西兰卡普织锦工艺，经典回字纹，耐磨耐用",
            price: 199.00,
            type: "weaving",
            img: "assets/images/shangpin/土家族织锦钱包.png"
        },
        {
            id: 3,
            name: "苗银梅花吊坠",
            desc: "纯手工锻打苗银，镶嵌天然玛瑙，民族风十足",
            price: 399.00,
            type: "silver",
            img: "assets/images/shangpin/苗银梅花吊坠.png"
        },
        {
            id: 4,
            name: "传统龙凤花烛",
            desc: "手工制作龙凤纹样花烛，适用于婚礼、节庆",
            price: 159.00,
            type: "candle",
            img: "assets/images/shangpin/传统龙凤花烛.png"
        },
        {
            id: 5,
            name: "苗绣民族风披肩",
            desc: "大尺寸苗绣披肩，经典花卉纹样，保暖美观",
            price: 599.00,
            type: "embroidery",
            img: "assets/images/shangpin/苗绣民族风披肩.png"
        },
        {
            id: 6,
            name: "织锦桌旗",
            desc: "土家族织锦桌旗，传统波浪纹，装饰家居",
            price: 299.00,
            type: "weaving",
            img: "assets/images/shangpin/织锦桌旗.png"
        },
        {
            id: 7,
            name: "苗银手镯",
            desc: "复古苗银手镯，手工錾刻花纹，开口可调",
            price: 459.00,
            type: "silver",
            img: "assets/images/shangpin/苗银手镯.png"
        },
        {
            id: 8,
            name: "节庆吉祥花烛",
            desc: "多色吉祥花烛组合，适用于春节、中秋等节日",
            price: 229.00,
            type: "candle",
            img: "assets/images/shangpin/土家节庆吉祥花烛.png"
        }
    ];

    utils.setLocalStorage('products', products);
    renderProductList(products);
    bindProductFilters(products);
}

// 渲染商品列表
function renderProductList(products) {
    const productListEl = utils.$('#product-list');
    if (products.length === 0) {
        productListEl.innerHTML = `
            <div style="text-align: center; padding: 60px 0; grid-column: 1/-1;">
                <img data-src="images/icons/no-product.png" alt="暂无商品" style="width: 100px; margin-bottom: 20px;">
                <p>没有找到符合条件的商品</p>
            </div>
        `;
        utils.lazyLoadImages();
        return;
    }

    let html = '';
    products.forEach(product => {
        html += `
            <div class="product-item card">
                <div class="img-box product-img">
                    <img data-src="${product.img}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-desc">${product.desc}</p>
                    <div class="product-price">¥${utils.formatPrice(product.price)}</div>
                    <div class="product-actions">
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">加入购物车</button>
                    </div>
                </div>
            </div>
        `;
    });
    productListEl.innerHTML = html;
    utils.lazyLoadImages();
    bindAddToCartEvents();
}

// 绑定商品筛选事件
function bindProductFilters(products) {
    const typeFilter = utils.$('#product-type');
    const priceFilter = utils.$('#product-price');
    const searchInput = utils.$('#product-search');
    const searchBtn = utils.$('.search-btn');

    function filterProducts() {
        const selectedType = typeFilter.value;
        const selectedPrice = priceFilter.value;
        const searchKeyword = searchInput.value.trim().toLowerCase();

        let filtered = products.filter(product => {
            if (selectedType !== 'all' && product.type !== selectedType) return false;

            if (selectedPrice !== 'all') {
                const [min, max] = selectedPrice.split('-');
                if (max) {
                    if (product.price < parseInt(min) || product.price > parseInt(max)) return false;
                } else {
                    if (product.price < parseInt(min.replace('+', ''))) return false;
                }
            }

            if (searchKeyword && !product.name.toLowerCase().includes(searchKeyword) && !product.desc.toLowerCase().includes(searchKeyword)) {
                return false;
            }

            return true;
        });

        renderProductList(filtered);
    }

    typeFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    searchBtn.addEventListener('click', filterProducts);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') filterProducts();
    });
}

// 绑定加入购物车事件
function bindAddToCartEvents() {
    const addToCartBtns = utils.$$('.add-to-cart');
    const products = utils.getLocalStorage('products') || [];

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === productId);

            if (!product) return;

            const existingItemIndex = state.cart.findIndex(item => item.id === productId);
            if (existingItemIndex > -1) {
                state.cart[existingItemIndex].quantity += 1;
            } else {
                state.cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    img: product.img,
                    quantity: 1
                });
            }

            utils.setLocalStorage('cart', state.cart);
            renderCart();
            updateCartCount();
            utils.$('#add-cart-success').style.display = 'block';
        });
    });
}

// 3. 初始化购物车功能
function initCart() {
    renderCart();
    updateCartTotal();

    utils.$('.checkout-btn').addEventListener('click', () => {
        if (state.cart.length === 0) return;
        
        utils.createModal('确认结算', '是否确认提交订单？', () => {
            state.cart = [];
            utils.setLocalStorage('cart', state.cart);
            renderCart();
            updateCartCount();
            utils.$('#checkout-success').style.display = 'block';
        });
    });

    utils.$('.go-to-cart').addEventListener('click', () => {
        utils.$('#add-cart-success').style.display = 'none';
        utils.$('#cart-modal').style.display = 'block';
    });
}

// 渲染购物车
function renderCart() {
    const cartItemsEl = utils.$('#cart-items');
    const cartTotalPriceEl = utils.$('#cart-total-price');
    const checkoutBtn = utils.$('.checkout-btn');

    if (state.cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="empty-cart" style="text-align: center; padding: 50px 0;">
                <img data-src="images/icons/empty-cart.png" alt="购物车为空" style="width: 100px; margin-bottom: 20px;">
                <p>购物车还是空的，快去挑选商品吧！</p>
            </div>
        `;
        cartTotalPriceEl.textContent = '¥0.00';
        checkoutBtn.disabled = true;
        utils.lazyLoadImages();
        return;
    }

    const totalPrice = state.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    cartTotalPriceEl.textContent = `¥${utils.formatPrice(totalPrice)}`;
    checkoutBtn.disabled = false;

    let html = '';
    state.cart.forEach(item => {
        html += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">¥${utils.formatPrice(item.price)}</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn increase" data-id="${item.id}">+</button>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">×</button>
            </div>
        `;
    });
    cartItemsEl.innerHTML = html;
    bindCartItemActions();
}

function updateCartTotal() {
    const cart = utils.getLocalStorage('cart') || [];
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalEl = utils.$('.cart-total span:last-child');
    if (totalEl) totalEl.textContent = `¥${total.toFixed(2)}`;
}

// 绑定购物车商品操作事件
function bindCartItemActions() {
    utils.$$('.quantity-btn.decrease').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            const itemIndex = state.cart.findIndex(item => item.id === productId);
            if (state.cart[itemIndex].quantity > 1) {
                state.cart[itemIndex].quantity -= 1;
            } else {
                state.cart.splice(itemIndex, 1);
            }
            utils.setLocalStorage('cart', state.cart);
            renderCart();
            updateCartCount();
        });
    });

    utils.$$('.quantity-btn.increase').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            const itemIndex = state.cart.findIndex(item => item.id === productId);
            state.cart[itemIndex].quantity += 1;
            utils.setLocalStorage('cart', state.cart);
            renderCart();
            updateCartCount();
        });
    });

    utils.$$('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const productId = parseInt(btn.dataset.id);
            state.cart = state.cart.filter(item => item.id !== productId);
            utils.setLocalStorage('cart', state.cart);
            renderCart();
            updateCartCount();
        });
    });
}

// 4. 加载我的作品
function loadMyWorks() {
    const myWorks = utils.getLocalStorage('myWorks') || [];
    const worksListEl = utils.$('#my-works-list');

    if (myWorks.length === 0) {
        worksListEl.innerHTML = `
            <div class="empty-works">
                <img data-src="images/diy/empty-works.png" alt="暂无作品">
                <p>你还没有创作作品，快去画布试试吧！</p>
            </div>
        `;
        utils.lazyLoadImages();
        return;
    }

    let html = '';
    myWorks.forEach(work => {
        html += `
            <div class="work-item">
                <img src="${work.url}" alt="${work.name}" class="work-img">
                <div class="work-info">
                    <h4>${work.name}</h4>
                    <div class="work-actions">
                        <button class="btn btn-outline view-work" data-id="${work.id}">查看</button>
                        <button class="btn btn-outline delete-work" data-id="${work.id}">删除</button>
                    </div>
                </div>
            </div>
        `;
    });
    worksListEl.innerHTML = html;

    utils.$$('.view-work').forEach(btn => {
        btn.addEventListener('click', () => {
            const workId = parseInt(btn.dataset.id);
            const work = myWorks.find(w => w.id === workId);
            utils.createModal('我的作品', `<img src="${work.url}" alt="${work.name}" style="width: 100%; border-radius: var(--border-radius);">`, () => {});
        });
    });

    utils.$$('.delete-work').forEach(btn => {
        btn.addEventListener('click', () => {
            const workId = parseInt(btn.dataset.id);
            utils.createModal('确认删除', '是否删除该作品？删除后不可恢复', () => {
                const updatedWorks = myWorks.filter(w => w.id !== workId);
                utils.setLocalStorage('myWorks', updatedWorks);
                loadMyWorks();
            });
        });
    });
}

// 5. 初始化模态框功能
function initModals() {
    utils.$$('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            utils.$$('.modal').forEach(modal => {
                modal.style.display = 'none';
            });
        });
    });

    utils.$$('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.closest('.modal').style.display = 'none';
            }
        });
    });

    utils.$('.cart-btn').addEventListener('click', (e) => {
        e.preventDefault();
        utils.$('#cart-modal').style.display = 'block';
    });
}

// 更新购物车数量
function updateCartCount() {
    const cartCount = state.cart.reduce((count, item) => count + item.quantity, 0);
    const cartCountEl = utils.$('#cart-count');
    if (cartCountEl) cartCountEl.textContent = cartCount;
}