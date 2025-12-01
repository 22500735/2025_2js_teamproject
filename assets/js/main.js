/* ========================================
   CampusPlan - 통합 JavaScript
   ======================================== */

// 전역 상태 관리
const AppState = {
    currentUser: null,
    currentPage: 'home',
    isLoggedIn: false
};

// 유틸리티 함수들
const Utils = {
    // 요소 선택
    $(selector) {
        return document.querySelector(selector);
    },
    
    $$(selector) {
        return document.querySelectorAll(selector);
    },
    
    // 페이지 표시/숨김
    showPage(pageId) {
        // 모든 페이지 숨기기
        this.$$('.page').forEach(page => {
            page.style.display = 'none';
        });
        
        // 선택된 페이지만 보이기
        const targetPage = this.$(`#${pageId}`);
        if (targetPage) {
            targetPage.style.display = 'block';
            AppState.currentPage = pageId;
        }
    },
    
    // 로컬 스토리지 헬퍼
    saveToStorage(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    
    getFromStorage(key) {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    
    removeFromStorage(key) {
        localStorage.removeItem(key);
    }
};

/* ========================================
   로그인 관련 기능
   ======================================== */
const Auth = {
    login() {
        const id = Utils.$('#userid').value;
        const pw = Utils.$('#userpw').value;

        if (id === 'admin' && pw === '1234') {
            AppState.isLoggedIn = true;
            AppState.currentUser = 'admin';
            Utils.saveToStorage('isLoggedIn', true);
            Utils.saveToStorage('currentUser', 'admin');
            
            alert('로그인 성공! 환영합니다.');
            Utils.showPage('home');
            this.updateNavigation();
        } else {
            alert('아이디 또는 비밀번호가 틀렸습니다.\n(ID: admin / PW: 1234)');
        }
    },
    
    logout() {
        AppState.isLoggedIn = false;
        AppState.currentUser = null;
        Utils.removeFromStorage('isLoggedIn');
        Utils.removeFromStorage('currentUser');
        
        Utils.showPage('login');
        this.updateNavigation();
    },
    
    checkAuthStatus() {
        const isLoggedIn = Utils.getFromStorage('isLoggedIn');
        const currentUser = Utils.getFromStorage('currentUser');
        
        if (isLoggedIn && currentUser) {
            AppState.isLoggedIn = true;
            AppState.currentUser = currentUser;
            Utils.showPage('home');
        } else {
            Utils.showPage('login');
        }
        
        this.updateNavigation();
    },
    
    updateNavigation() {
        const navMenu = Utils.$('.nav-menu');
        const loginBtn = Utils.$('#loginBtn');
        const logoutBtn = Utils.$('#logoutBtn');
        
        if (AppState.isLoggedIn) {
            if (navMenu) navMenu.style.display = 'flex';
            if (loginBtn) loginBtn.style.display = 'none';
            if (logoutBtn) logoutBtn.style.display = 'inline-block';
        } else {
            if (navMenu) navMenu.style.display = 'none';
            if (loginBtn) loginBtn.style.display = 'inline-block';
            if (logoutBtn) logoutBtn.style.display = 'none';
        }
    }
};

/* ========================================
   My Page 관련 기능
   ======================================== */
const MyPage = {
    init() {
        const myPageBtn = Utils.$('#myPageBtn');
        const backBtn = Utils.$('#backBtn');
        const saveBtn = Utils.$('#saveBtn');
        const clearBtn = Utils.$('#clearBtn');
        
        if (myPageBtn) {
            myPageBtn.addEventListener('click', () => {
                Utils.showPage('mypage');
                this.loadSavedData();
            });
        }
        
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                Utils.showPage('home');
            });
        }
        
        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveData());
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', () => this.clearData());
        }
    },
    
    saveData() {
        const majorText = Utils.$('#majorText');
        const liberalText = Utils.$('#liberalText');
        
        if (majorText && liberalText) {
            Utils.saveToStorage('majorLines', majorText.value);
            Utils.saveToStorage('liberalLines', liberalText.value);
            alert('저장되었습니다!');
        }
    },
    
    clearData() {
        const majorText = Utils.$('#majorText');
        const liberalText = Utils.$('#liberalText');
        
        if (majorText && liberalText) {
            majorText.value = '';
            liberalText.value = '';
            Utils.removeFromStorage('majorLines');
            Utils.removeFromStorage('liberalLines');
            alert('삭제되었습니다!');
        }
    },
    
    loadSavedData() {
        const majorText = Utils.$('#majorText');
        const liberalText = Utils.$('#liberalText');
        const savedMajorLines = Utils.getFromStorage('majorLines');
        const savedLiberalLines = Utils.getFromStorage('liberalLines');
        
        if (majorText && savedMajorLines) {
            majorText.value = savedMajorLines;
        }
        if (liberalText && savedLiberalLines) {
            liberalText.value = savedLiberalLines;
        }
    }
};

/* ========================================
   Todo 관련 기능
   ======================================== */
const TodoManager = {
    init() {
        this.bindAddButtons();
        this.bindRemoveButtons();
        this.bindItemEvents();
        this.loadTodos();
    },
    
    bindAddButtons() {
        const addBtns = Utils.$$('.add-btn');
        
        addBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                const text = prompt("할 일을 입력하세요");
                
                if (text) {
                    const column = e.target.closest('.day-column');
                    const list = column.querySelector('ul');
                    const dayName = column.querySelector('.day-header span').textContent;
                    
                    this.addTodoItem(list, text, dayName);
                }
            });
        });
    },
    
    bindRemoveButtons() {
        const removeAllBtns = Utils.$$('.remove-all-btn');
        
        removeAllBtns.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                if (confirm("이 요일의 할 일을 모두 삭제하시겠습니까?")) {
                    const column = e.target.closest('.day-column');
                    const list = column.querySelector('ul');
                    const dayName = column.querySelector('.day-header span').textContent;
                    
                    list.innerHTML = '';
                    this.saveTodos();
                }
            });
        });
    },
    
    bindItemEvents() {
        const mainContainer = Utils.$('.main-container');
        
        if (mainContainer) {
            mainContainer.addEventListener('click', (e) => {
                // 삭제 버튼 클릭
                if (e.target.classList.contains('delete-btn')) {
                    const item = e.target.parentElement;
                    item.remove();
                    this.saveTodos();
                }
                
                // 체크박스 클릭
                if (e.target.classList.contains('todo-check')) {
                    const item = e.target.closest('.todo-item');
                    
                    if (e.target.checked) {
                        item.classList.add('done');
                    } else {
                        item.classList.remove('done');
                    }
                    this.saveTodos();
                }
            });
        }
    },
    
    addTodoItem(list, text, dayName) {
        const todoId = Date.now();
        list.innerHTML += `
            <li class="todo-item" data-id="${todoId}">
                <div class="content-wrapper">
                    <input type="checkbox" class="todo-check">
                    <span>${text}</span>
                </div>
                <button class="delete-btn">×</button>
            </li>
        `;
        this.saveTodos();
    },
    
    saveTodos() {
        const todos = {};
        const dayColumns = Utils.$$('.day-column');
        
        dayColumns.forEach(column => {
            const dayName = column.querySelector('.day-header span').textContent;
            const items = column.querySelectorAll('.todo-item');
            
            todos[dayName] = Array.from(items).map(item => ({
                id: item.dataset.id,
                text: item.querySelector('span').textContent,
                done: item.classList.contains('done')
            }));
        });
        
        Utils.saveToStorage('weeklyTodos', todos);
    },
    
    loadTodos() {
        const todos = Utils.getFromStorage('weeklyTodos');
        if (!todos) return;
        
        const dayColumns = Utils.$$('.day-column');
        
        dayColumns.forEach(column => {
            const dayName = column.querySelector('.day-header span').textContent;
            const list = column.querySelector('ul');
            const dayTodos = todos[dayName] || [];
            
            list.innerHTML = '';
            dayTodos.forEach(todo => {
                const doneClass = todo.done ? ' done' : '';
                const checkedAttr = todo.done ? ' checked' : '';
                
                list.innerHTML += `
                    <li class="todo-item${doneClass}" data-id="${todo.id}">
                        <div class="content-wrapper">
                            <input type="checkbox" class="todo-check"${checkedAttr}>
                            <span>${todo.text}</span>
                        </div>
                        <button class="delete-btn">×</button>
                    </li>
                `;
            });
        });
    }
};

/* ========================================
   시간표 관련 기능
   ======================================== */
const Timetable = {
    init() {
        this.bindCreateButton();
        this.currentMonth = new Date().getMonth() + 1;
    },
    
    bindCreateButton() {
        const createBtn = Utils.$('#createTableBtn');
        if (createBtn) {
            createBtn.addEventListener('click', () => this.createTable());
        }
    },
    
    createTable() {
        const days = ["일", "월", "화", "수", "목", "금", "토"];
        let base = '<table id="wkTable"><thead><tr><th class="marginCell"></th>';
        
        for (let i = 0; i < days.length; i++) {
            if (i === 0) {
                base += `<th class="sun" colspan="6">${days[i]} / <input type="text"></th>`;
            } else if (i === 6) {
                base += `<th class="sat" colspan="6">${days[i]} / <input type="text"></th>`;
            } else {
                base += `<th class="wkday" colspan="6">${days[i]} / <input type="text"></th>`;
            }
        }
        
        base += '</tr></thead><tbody>';
        
        for (let j = 0; j <= 23; j++) {
            if (j < 12 && j !== 0) {
                base += `<tr><td class="time">AM${j}</td>`;
            } else if (j === 0) {
                base += `<tr><td class="time">AM12</td>`;
            } else if (j === 12) {
                base += `<tr><td class="time">PM12</td>`;
            } else {
                base += `<tr><td class="time">PM${j - 12}</td>`;
            }
            
            for (let k = 0; k <= 41; k++) {
                base += '<td class="cell" onclick="Timetable.paintCell(this)"></td>';
            }
            base += '</tr>';
        }
        
        base += '</tbody></table>';
        
        const timeTableDiv = Utils.$('#timeTable');
        if (timeTableDiv) {
            timeTableDiv.innerHTML = base;
        }
    },
    
    paintCell(cell) {
        if (cell.style.backgroundColor === 'rgb(93, 200, 205)') {
            cell.style.backgroundColor = '';
        } else {
            cell.style.backgroundColor = '#5DC8CD';
        }
    },
    
    switchMonth(month) {
        this.currentMonth = month;
        // 월별 시간표 데이터 로드 로직 추가 가능
        Utils.$$('.month').forEach(m => {
            m.style.backgroundColor = '';
        });
        
        const currentMonthEl = Utils.$(`[data-month="${month}"]`);
        if (currentMonthEl) {
            currentMonthEl.style.backgroundColor = 'rgb(213, 248, 246)';
        }
    }
};

/* ========================================
   네비게이션 관리
   ======================================== */
const Navigation = {
    init() {
        this.bindNavLinks();
        this.bindMenuButtons();
    },
    
    bindNavLinks() {
        // 네비게이션 링크들
        const navLinks = Utils.$$('[data-page]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.dataset.page;
                
                if (!AppState.isLoggedIn && targetPage !== 'login') {
                    alert('로그인이 필요합니다.');
                    Utils.showPage('login');
                    return;
                }
                
                Utils.showPage(targetPage);
                
                // 특정 페이지 초기화
                if (targetPage === 'todo') {
                    TodoManager.init();
                } else if (targetPage === 'timetable') {
                    Timetable.init();
                } else if (targetPage === 'mypage') {
                    MyPage.loadSavedData();
                }
            });
        });
    },
    
    bindMenuButtons() {
        // 로그인/로그아웃 버튼
        const loginBtn = Utils.$('#loginBtn');
        const logoutBtn = Utils.$('#logoutBtn');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => Utils.showPage('login'));
        }
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => Auth.logout());
        }
    }
};

/* ========================================
   앱 초기화
   ======================================== */
const App = {
    init() {
        // DOM이 로드된 후 실행
        document.addEventListener('DOMContentLoaded', () => {
            console.log('CampusPlan 앱이 시작되었습니다.');
            
            // 각 모듈 초기화
            Auth.checkAuthStatus();
            Navigation.init();
            MyPage.init();
            
            // 전역 이벤트 리스너
            this.bindGlobalEvents();
            
            // 초기 페이지 설정
            if (!AppState.isLoggedIn) {
                Utils.showPage('login');
            }
        });
    },
    
    bindGlobalEvents() {
        // Enter 키로 로그인
        const loginForm = Utils.$('#loginForm');
        if (loginForm) {
            loginForm.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    Auth.login();
                }
            });
        }
        
        // 전역 키보드 단축키
        document.addEventListener('keydown', (e) => {
            // Ctrl+L: 로그아웃
            if (e.ctrlKey && e.key === 'l' && AppState.isLoggedIn) {
                e.preventDefault();
                Auth.logout();
            }
            
            // ESC: 홈으로 이동
            if (e.key === 'Escape' && AppState.isLoggedIn) {
                Utils.showPage('home');
            }
        });
    }
};

// 앱 시작
App.init();
