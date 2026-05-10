// 浪漫表白页面交互脚本

// DOM元素引用
const heart = document.getElementById('heart');
const heartContainer = document.getElementById('heartContainer');
const surpriseContainer = document.getElementById('surpriseContainer');
const successOverlay = document.getElementById('successOverlay');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const backBtn = document.getElementById('backBtn');
const bgMusic = document.getElementById('bgMusic');
const clickHint = document.getElementById('clickHint');

// 点击爱心次数计数器
let clickCount = 0;

// 创建飘动的小爱心
function createFloatingHeart(x, y) {
    const floatingHeart = document.createElement('div');
    floatingHeart.className = 'floating-heart';
    floatingHeart.innerHTML = '💗';
    floatingHeart.style.left = x + 'px';
    floatingHeart.style.top = y + 'px';
    document.body.appendChild(floatingHeart);

    // 随机方向和距离
    const randomX = (Math.random() - 0.5) * 200;
    const randomY = -100 - Math.random() * 150;
    const randomScale = 0.5 + Math.random() * 0.5;
    const randomDuration = 1 + Math.random() * 1;

    floatingHeart.style.setProperty('--random-x', randomX + 'px');
    floatingHeart.style.setProperty('--random-y', randomY + 'px');
    floatingHeart.style.setProperty('--random-scale', randomScale);
    floatingHeart.style.setProperty('--random-duration', randomDuration + 's');

    // 动画结束后移除元素
    floatingHeart.addEventListener('animationend', () => {
        floatingHeart.remove();
    });
}

// 点击爱心处理函数
function handleHeartClick(event) {
    // 增加点击计数
    clickCount++;

    // 添加点击动画类
    heart.classList.add('clicked');
    
    // 移除动画类以便下次点击
    setTimeout(() => {
        heart.classList.remove('clicked');
    }, 600);

    // 获取点击位置创建飘动爱心
    const rect = heartContainer.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    // 创建多个飘动爱心
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingHeart(x, y);
        }, i * 100);
    }

    // 第一次点击时显示惊喜内容
    if (clickCount === 1) {
        // 隐藏点击提示
        clickHint.style.opacity = '0';
        
        // 延迟显示惊喜内容
        setTimeout(() => {
            surpriseContainer.classList.add('show');
        }, 800);
    }
}

// "愿意"按钮点击处理
function handleYesClick() {
    // 隐藏惊喜卡片
    surpriseContainer.classList.remove('show');
    
    // 显示成功弹窗
    setTimeout(() => {
        successOverlay.classList.add('show');
        
        // 创建更多飘动爱心庆祝
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const x = window.innerWidth / 2;
                const y = window.innerHeight / 2;
                createFloatingHeart(x, y);
            }, i * 100);
        }
    }, 300);
}

// "考虑一下"按钮点击处理
function handleNoClick() {
    // 轻微抖动效果
    const card = surpriseContainer.querySelector('.surprise-card');
    card.style.animation = 'shake 0.5s ease';
    
    setTimeout(() => {
        card.style.animation = '';
    }, 500);
}

// "返回首页"按钮点击处理
function handleBackClick() {
    // 隐藏成功弹窗
    successOverlay.classList.remove('show');
    
    // 重置点击计数
    clickCount = 0;
    
    // 显示点击提示
    clickHint.style.opacity = '1';
}

// 自动播放背景音乐
function playBackgroundMusic() {
    // 尝试播放音乐
    bgMusic.play().then(() => {
        console.log('背景音乐播放成功');
    }).catch((error) => {
        console.log('背景音乐播放失败:', error);
        // 如果自动播放失败，提示用户点击播放
        createMusicPrompt();
    });
}

// 创建音乐播放提示
function createMusicPrompt() {
    const promptDiv = document.createElement('div');
    promptDiv.className = 'music-prompt';
    promptDiv.innerHTML = `
        <div class="music-prompt-content">
            <span class="music-icon">🎵</span>
            <p>点击此处播放背景音乐</p>
        </div>
    `;
    document.body.appendChild(promptDiv);

    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .music-prompt {
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 50;
        }
        .music-prompt-content {
            display: flex;
            align-items: center;
            gap: 10px;
            background: rgba(255, 255, 255, 0.9);
            padding: 15px 25px;
            border-radius: 50px;
            box-shadow: 0 5px 20px rgba(238, 90, 155, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
        }
        .music-prompt-content:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(238, 90, 155, 0.4);
        }
        .music-icon {
            font-size: 1.5rem;
            animation: musicBounce 1s ease-in-out infinite;
        }
        @keyframes musicBounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
        .music-prompt p {
            margin: 0;
            color: #e84393;
            font-size: 0.9rem;
        }
        .music-prompt.hidden {
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);

    // 点击提示播放音乐
    promptDiv.addEventListener('click', () => {
        bgMusic.play().then(() => {
            promptDiv.classList.add('hidden');
        }).catch((error) => {
            console.log('播放失败:', error);
        });
    });
}

// 添加飘动爱心的CSS样式
function addFloatingHeartStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .floating-heart {
            position: fixed;
            font-size: 24px;
            pointer-events: none;
            z-index: 1000;
            animation: floatUp var(--random-duration, 1.5s) ease-out forwards;
            transform: scale(var(--random-scale, 1));
        }
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: scale(var(--random-scale, 1)) translate(0, 0);
            }
            100% {
                opacity: 0;
                transform: scale(var(--random-scale, 1)) translate(var(--random-x, 0), var(--random-y, -150px));
            }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', () => {
    // 添加飘动爱心样式
    addFloatingHeartStyles();

    // 添加爱心点击事件
    heartContainer.addEventListener('click', handleHeartClick);

    // 添加按钮点击事件
    yesBtn.addEventListener('click', handleYesClick);
    noBtn.addEventListener('click', handleNoClick);
    backBtn.addEventListener('click', handleBackClick);

    // 页面加载后自动播放音乐
    setTimeout(() => {
        playBackgroundMusic();
    }, 500);
});

// 添加触摸设备支持
document.addEventListener('touchstart', () => {}, { passive: true });