// ========================================
// 心情日记 - 核心逻辑
// ========================================

class MoodJournal {
    constructor() {
        this.currentMood = null;
        this.currentModel = null;
        this.customMoods = this.loadCustomMoods();
        this.records = this.loadRecords();
        this.init();
    }

    init() {
        this.renderCustomMoods();
        this.bindEvents();
        this.updateWeekView();
    }

    // ========================================
    // 数据持久化
    // ========================================

    loadCustomMoods() {
        const stored = localStorage.getItem('customMoods');
        return stored ? JSON.parse(stored) : [];
    }

    saveCustomMoods() {
        localStorage.setItem('customMoods', JSON.stringify(this.customMoods));
    }

    loadRecords() {
        const stored = localStorage.getItem('moodRecords');
        return stored ? JSON.parse(stored) : [];
    }

    saveRecords() {
        localStorage.setItem('moodRecords', JSON.stringify(this.records));
    }

    // ========================================
    // 事件绑定
    // ========================================

    bindEvents() {
        // 心情选择
        document.querySelectorAll('.mood-item:not(.mood-add)').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const mood = e.currentTarget.dataset.mood;
                const emoji = e.currentTarget.dataset.emoji;
                this.selectMood(mood, emoji);
            });
        });

        // 新增心情按钮
        document.getElementById('add-mood-btn').addEventListener('click', () => {
            this.showAddMoodModal();
        });

        // 新增心情表单
        document.getElementById('add-mood-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addCustomMood();
        });

        // 取消新增心情
        document.getElementById('cancel-add-mood').addEventListener('click', () => {
            this.hideAddMoodModal();
        });

        // 模型选择
        document.querySelectorAll('.model-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const model = e.currentTarget.dataset.model;
                this.selectModel(model);
            });
        });

        // 返回按钮
        document.getElementById('back-to-home').addEventListener('click', () => {
            this.showView('home-view');
        });

        document.getElementById('back-from-abc').addEventListener('click', () => {
            this.showView('model-select-view');
        });

        document.getElementById('back-from-evidence').addEventListener('click', () => {
            this.showView('model-select-view');
        });

        document.getElementById('back-from-surfing').addEventListener('click', () => {
            this.showView('model-select-view');
        });

        document.getElementById('back-to-home-from-card').addEventListener('click', () => {
            this.showView('home-view');
        });

        // 表单提交
        document.getElementById('abc-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitABCForm(e.target);
        });

        document.getElementById('evidence-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitEvidenceForm(e.target);
        });

        document.getElementById('surfing-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitSurfingForm(e.target);
        });

        // 滑块实时更新
        const slider = document.querySelector('.slider');
        const sliderValue = document.querySelector('.slider-value');
        slider.addEventListener('input', (e) => {
            sliderValue.textContent = e.target.value;
        });

        // 底部导航
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const view = e.currentTarget.dataset.view;
                this.switchTab(view);
            });
        });
    }

    // ========================================
    // 视图切换
    // ========================================

    showView(viewId) {
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });
        document.getElementById(viewId).classList.add('active');
    }

    switchTab(view) {
        // 更新导航按钮状态
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.view === view) {
                btn.classList.add('active');
            }
        });

        // 切换视图
        if (view === 'home') {
            this.showView('home-view');
        } else if (view === 'history') {
            this.updateWeekView();
            this.showView('history-view');
        }
    }

    // ========================================
    // 心情选择
    // ========================================

    selectMood(mood, emoji) {
        this.currentMood = { mood, emoji };
        this.showView('model-select-view');
    }

    // ========================================
    // 自定义心情
    // ========================================

    showAddMoodModal() {
        document.getElementById('add-mood-modal').classList.add('active');
    }

    hideAddMoodModal() {
        document.getElementById('add-mood-modal').classList.remove('active');
        document.getElementById('add-mood-form').reset();
    }

    addCustomMood() {
        const emoji = document.getElementById('new-mood-emoji').value.trim();
        const label = document.getElementById('new-mood-label').value.trim();

        if (!emoji || !label) {
            alert('请填写完整信息');
            return;
        }

        const moodId = 'custom_' + Date.now();
        this.customMoods.push({ id: moodId, emoji, label });
        this.saveCustomMoods();
        this.renderCustomMoods();
        this.hideAddMoodModal();
    }

    renderCustomMoods() {
        const grid = document.querySelector('.mood-grid');
        const addBtn = document.getElementById('add-mood-btn');

        // 移除旧的自定义心情
        document.querySelectorAll('.mood-item.custom').forEach(item => item.remove());

        // 添加自定义心情
        this.customMoods.forEach(mood => {
            const btn = document.createElement('button');
            btn.className = 'mood-item custom';
            btn.dataset.mood = mood.id;
            btn.dataset.emoji = mood.emoji;
            btn.innerHTML = `
                <span class="mood-emoji">${mood.emoji}</span>
                <span class="mood-label">${mood.label}</span>
            `;
            btn.addEventListener('click', () => {
                this.selectMood(mood.id, mood.emoji);
            });
            grid.insertBefore(btn, addBtn);
        });
    }

    // ========================================
    // 模型选择
    // ========================================

    selectModel(model) {
        this.currentModel = model;
        if (model === 'abc') {
            this.showView('abc-view');
        } else if (model === 'evidence') {
            this.showView('evidence-view');
        } else if (model === 'surfing') {
            this.showView('surfing-view');
        }
    }

    // ========================================
    // 表单提交
    // ========================================

    submitABCForm(form) {
        const formData = new FormData(form);
        const data = {
            event: formData.get('event'),
            belief: formData.get('belief'),
            consequence: formData.get('consequence')
        };

        if (!data.event || !data.belief || !data.consequence) {
            alert('请填写完整信息');
            return;
        }

        this.saveRecord('abc', data);
        form.reset();
        this.showEncouragementCard();
    }

    submitEvidenceForm(form) {
        const formData = new FormData(form);
        const data = {
            thought: formData.get('thought'),
            support: formData.get('support'),
            against: formData.get('against'),
            balanced: formData.get('balanced')
        };

        if (!data.thought || !data.support || !data.against || !data.balanced) {
            alert('请填写完整信息');
            return;
        }

        this.saveRecord('evidence', data);
        form.reset();
        this.showEncouragementCard();
    }

    submitSurfingForm(form) {
        const formData = new FormData(form);
        const data = {
            intensity: formData.get('intensity'),
            body: formData.get('body'),
            observation: formData.get('observation')
        };

        if (!data.body || !data.observation) {
            alert('请填写完整信息');
            return;
        }

        this.saveRecord('surfing', data);
        form.reset();
        this.showEncouragementCard();
    }

    // ========================================
    // 记录保存
    // ========================================

    saveRecord(model, data) {
        const record = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            mood: this.currentMood.mood,
            emoji: this.currentMood.emoji,
            model: model,
            data: data
        };

        this.records.unshift(record);
        this.saveRecords();
    }

    // ========================================
    // 鼓励卡片
    // ========================================

    showEncouragementCard() {
        const messages = this.getEncouragementMessage(this.currentModel);
        
        document.getElementById('card-emoji').textContent = this.currentMood.emoji;
        document.getElementById('card-title').textContent = messages.title;
        document.getElementById('card-message').textContent = messages.message;
        document.getElementById('card-date').textContent = this.formatDateTime(new Date());

        this.showView('card-view');
    }

    getEncouragementMessage(model) {
        const messages = {
            abc: {
                title: '你做得很好',
                message: '觉察到想法与情绪的关系，是改变的第一步。记住，改变想法，就能改变感受。'
            },
            evidence: {
                title: '理性的力量',
                message: '你正在用证据检验自己的想法，这是非常理性和勇敢的行为。继续保持这种客观的态度。'
            },
            surfing: {
                title: '观察的智慧',
                message: '你正在学会与不适共处。记住，情绪就像海浪，它会自然升起，也会自然落下。'
            }
        };

        return messages[model] || messages.abc;
    }

    // ========================================
    // 周总结
    // ========================================

    updateWeekView() {
        this.renderWeekChart();
        this.renderWeekStats();
        this.renderHistoryList();
    }

    renderWeekChart() {
        const chartContainer = document.getElementById('week-chart');
        const weekData = this.getWeekData();

        if (weekData.every(day => day.count === 0)) {
            chartContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📊</div>
                    <p class="empty-text">还没有记录哦，开始记录你的心情吧</p>
                </div>
            `;
            return;
        }

        const maxCount = Math.max(...weekData.map(d => d.count), 1);
        const bars = weekData.map(day => {
            const height = (day.count / maxCount) * 100;
            return `<div class="chart-bar" style="height: ${height}%"></div>`;
        }).join('');

        const labels = weekData.map(day => 
            `<div class="chart-label">${day.label}</div>`
        ).join('');

        chartContainer.innerHTML = `
            <h3 class="chart-title">本周记录次数</h3>
            <div class="chart-bars">${bars}</div>
            <div class="chart-labels">${labels}</div>
        `;
    }

    renderWeekStats() {
        const statsContainer = document.getElementById('week-stats');
        const weekRecords = this.getWeekRecords();
        
        if (weekRecords.length === 0) {
            statsContainer.innerHTML = '';
            return;
        }

        const moodCounts = {};
        weekRecords.forEach(record => {
            moodCounts[record.emoji] = (moodCounts[record.emoji] || 0) + 1;
        });

        const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];

        statsContainer.innerHTML = `
            <div class="stat-item">
                <span class="stat-label">本周记录</span>
                <span class="stat-value">${weekRecords.length} 次</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">最常出现</span>
                <span class="stat-value">${topMood[0]} × ${topMood[1]}</span>
            </div>
        `;
    }

    renderHistoryList() {
        const listContainer = document.getElementById('history-list');
        const recentRecords = this.records.slice(0, 20);

        if (recentRecords.length === 0) {
            listContainer.innerHTML = '';
            return;
        }

        const modelNames = {
            abc: 'ABC 模型',
            evidence: '证据核查',
            surfing: '情绪冲浪'
        };

        listContainer.innerHTML = recentRecords.map(record => `
            <div class="history-item">
                <div class="history-header">
                    <span class="history-emoji">${record.emoji}</span>
                    <div class="history-info">
                        <div class="history-mood">${this.getMoodLabel(record.mood, record.emoji)}</div>
                        <div class="history-time">${this.formatDateTime(new Date(record.timestamp))}</div>
                    </div>
                    <span class="history-model">${modelNames[record.model]}</span>
                </div>
            </div>
        `).join('');
    }

    getMoodLabel(moodId, emoji) {
        const defaultMoods = {
            happy: '开心',
            anxious: '焦虑',
            calm: '平静',
            angry: '愤怒',
            sad: '低落',
            tired: '疲惫',
            excited: '兴奋'
        };

        if (defaultMoods[moodId]) {
            return defaultMoods[moodId];
        }

        const customMood = this.customMoods.find(m => m.id === moodId);
        return customMood ? customMood.label : emoji;
    }

    // ========================================
    // 数据统计辅助函数
    // ========================================

    getWeekData() {
        const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
        const today = new Date();
        const weekData = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dayStart = new Date(date.setHours(0, 0, 0, 0));
            const dayEnd = new Date(date.setHours(23, 59, 59, 999));

            const count = this.records.filter(record => {
                const recordDate = new Date(record.timestamp);
                return recordDate >= dayStart && recordDate <= dayEnd;
            }).length;

            weekData.push({
                label: days[date.getDay() === 0 ? 6 : date.getDay() - 1],
                count: count
            });
        }

        return weekData;
    }

    getWeekRecords() {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);

        return this.records.filter(record => {
            return new Date(record.timestamp) >= weekAgo;
        });
    }

    // ========================================
    // 工具函数
    // ========================================

    formatDateTime(date) {
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes} 分钟前`;
        if (hours < 24) return `${hours} 小时前`;
        if (days < 7) return `${days} 天前`;

        const month = date.getMonth() + 1;
        const day = date.getDate();
        const hour = date.getHours().toString().padStart(2, '0');
        const minute = date.getMinutes().toString().padStart(2, '0');

        return `${month}月${day}日 ${hour}:${minute}`;
    }
}

// ========================================
// 初始化应用
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    window.moodJournal = new MoodJournal();
});

// ========================================
// Service Worker 注册
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
