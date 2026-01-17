// Data is loaded from weeks_data.js


class App {
    constructor() {
        this.currentWeekId = null;
        this.currentTab = 'notes'; // notes or quiz
        this.init();
    }

    init() {
        this.renderSidebar();
        this.setupEventListeners();
    }

    renderSidebar() {
        const nav = document.getElementById('weekNav');
        nav.innerHTML = '';

        weeksData.forEach(week => {
            const btn = document.createElement('button');
            btn.className = 'week-btn';
            btn.innerHTML = `
                <span class="week-number">${week.weekId}</span>
                ${week.title}
            `;
            btn.onclick = () => this.loadWeek(week.weekId);
            nav.appendChild(btn);
        });
    }

    loadWeek(weekId) {
        this.currentWeekId = weekId;
        const week = weeksData.find(w => w.weekId === weekId);

        // Update UI active state
        document.querySelectorAll('.week-btn').forEach(btn => btn.classList.remove('active'));
        const buttons = document.querySelectorAll('.week-btn');
        if (buttons[weekId - 1]) buttons[weekId - 1].classList.add('active');

        // Update Header
        document.getElementById('currentWeekTitle').textContent = week.title;
        document.getElementById('questionCountBadge').style.display = 'inline-block';
        document.getElementById('questionCountBadge').textContent = `${week.questions.length} Soru`;

        // Show Content
        document.getElementById('emptyState').style.display = 'none';
        document.getElementById('contentWrapper').style.display = 'flex';

        // Close sidebar on mobile
        this.toggleSidebar(false);

        // Render current tab
        this.renderTabContent();
    }

    switchTab(tabName) {
        this.currentTab = tabName;

        // Update tab UI
        document.querySelectorAll('.tab-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });

        this.renderTabContent();
    }

    renderTabContent() {
        const container = document.getElementById('tabContent');
        const week = weeksData.find(w => w.weekId === this.currentWeekId);

        container.style.opacity = '0';

        setTimeout(() => {
            if (this.currentTab === 'notes') {
                container.innerHTML = week.notesHtml;
            } else {
                this.renderQuiz(week.questions, container);
            }
            container.style.opacity = '1';
        }, 200);
    }

    renderQuiz(questions, container) {
        if (!questions || questions.length === 0) {
            container.innerHTML = '<div class="empty-state"><p>Bu hafta için soru bulunamadı.</p></div>';
            return;
        }

        let html = '<div class="quiz-container">';

        questions.forEach((q, index) => {
            html += `
                <div class="question-card" id="q-${index}">
                    <div class="question-header">
                        <span>Soru ${index + 1}</span>
                    </div>
                    <div class="question-text">${q.question}</div>
                    <div class="options-grid">
                        ${q.options.map(opt => `
                            <button class="option-btn" onclick="window.app.checkAnswer(${index}, '${opt.replace(/'/g, "\\'")}', this)">
                                ${opt}
                            </button>
                        `).join('')}
                    </div>
                    <div class="hint-section">
                        <button class="hint-toggle" onclick="window.app.toggleHint(${index})">
                            <i class="fa-regular fa-lightbulb"></i> İpucu Göster
                        </button>
                        <div class="hint-content" id="hint-${index}">
                            ${q.hint}
                        </div>
                    </div>
                </div>
            `;
        });

        html += '</div>';
        container.innerHTML = html;
    }

    checkAnswer(qIndex, selectedOption, btnElement) {
        const week = weeksData.find(w => w.weekId === this.currentWeekId);
        const question = week.questions[qIndex];
        const card = document.getElementById(`q-${qIndex}`);

        // Disable all buttons in this card
        const buttons = card.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            btn.disabled = true;
            if (btn.textContent.trim() === question.answer) {
                btn.classList.add('correct');
            }
        });

        if (selectedOption !== question.answer) {
            btnElement.classList.add('wrong');
        }
    }

    toggleHint(index) {
        const hintEl = document.getElementById(`hint-${index}`);
        hintEl.classList.toggle('visible');
    }

    toggleSidebar(show) {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('overlay');

        if (show) {
            sidebar.classList.add('active');
            overlay.classList.add('active');
        } else {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        }
    }

    setupEventListeners() {
        // Tab Switching
        document.querySelectorAll('.tab-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tab = e.target.closest('.tab-item').dataset.tab;
                this.switchTab(tab);
            });
        });

        // Mobile Menu
        document.getElementById('menuToggle').addEventListener('click', () => this.toggleSidebar(true));
        document.getElementById('overlay').addEventListener('click', () => this.toggleSidebar(false));

        // Expose specific methods to global scope for HTML inline events
        window.app = this;
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
