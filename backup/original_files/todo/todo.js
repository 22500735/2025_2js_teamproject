// 1. 모든 추가 버튼 가져오기 (Javascript 11 - querySelectorAll)
// '.add-btn' 클래스를 가진 요소를 모두 찾습니다. (총 7개)
const addBtns = document.querySelectorAll('.add-btn');

// 2. 각 버튼에 클릭 이벤트 연결하기 (Javascript 11 - forEach)
addBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        
        // (1) 할 일 입력 받기
        const text = prompt("할 일을 입력하세요");

        if (text) {
            // (2) 내가 클릭한 버튼(e.target)이 속한 '요일 기둥' 찾기
            // parentElement를 두 번 쓰면 버튼 -> 헤더 -> 기둥(day-column) 순으로 올라갑니다.
            const column = e.target.parentElement.parentElement;
            
            // (3) 그 기둥 안에 있는 리스트(ul) 찾기
            const list = column.querySelector('ul');

            // (4) 내용 추가 (Javascript 09 - innerHTML)
            list.innerHTML += `
                <li class="todo-item">
                    <div class="content-wrapper">
                        <input type="checkbox" class="todo-check">
                        <span>${text}</span>
                    </div>
                    <button class="delete-btn">X</button>
                </li>
            `;
        }
    });
});

// 3. 삭제 기능 (Javascript 11 - 이벤트 위임)
const mainContainer = document.querySelector('.main-container');

mainContainer.addEventListener('click', (e) => {
    
    // 클릭된 요소가 삭제 버튼인지 확인
    if (e.target.classList.contains('delete-btn')) {
        
        // 삭제 버튼의 부모(li)를 찾아서 숨김 처리 (Javascript 09 - style.display)
        const item = e.target.parentElement;
        item.style.display = 'none';
    }

    // Javascript 10.pdf (Checkbox) & Javascript 09.pdf (classList) 활용
    if (e.target.classList.contains('todo-check')) {
        
        // 체크박스의 부모(div) -> 그 부모(li)를 찾습니다.
        const item = e.target.parentElement.parentElement;

        // 체크 상태(checked)에 따라 .done 클래스를 넣거나 뺍니다.
        if (e.target.checked) {
            item.classList.add('done'); // 스타일 적용 (Javascript 09)
        } else {
            item.classList.remove('done'); // 스타일 해제
        }
    }
});

// 4. 모든 빼기 버튼 가져오기 (Javascript 11 - querySelectorAll)
const removeAllBtns = document.querySelectorAll('.remove-all-btn');

// 5. 각 빼기 버튼에 클릭 이벤트 연결하기
removeAllBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        
        // (1) 정말 삭제할지 물어보기 (선택사항)
        if(confirm("이 요일의 할 일을 모두 삭제하시겠습니까?")) {
            
            // (2) 내가 클릭한 버튼이 속한 '요일 기둥' 찾기
            // HTML 구조: button -> div(btn-group) -> div(day-header) -> div(day-column)
            const btnGroup = e.target.parentElement;
            const header = btnGroup.parentElement;
            const column = header.parentElement;

            // (3) 그 기둥 안에 있는 리스트(ul) 찾기
            const list = column.querySelector('ul');

            // (4) 리스트 내용 비우기 (Javascript 09 - innerHTML)
            // innerHTML을 빈 문자열('')로 설정하면 자식 요소가 모두 사라집니다.
            list.innerHTML = '';
        }
    });
});