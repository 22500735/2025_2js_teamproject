const inputField = document.querySelector('#todo-input'); 
const addButton = document.querySelector('#add-btn');    
const listArea = document.querySelector('#todo-list');    

function addTodo() {
    const text = inputField.value;

    if (text === '') {
        alert('내용을 입력해주세요!');
        return;
    }

    const newLi = document.createElement('li');
    
    newLi.textContent = text; 

    newLi.addEventListener('click', function() {
        newLi.remove();
    });

    listArea.appendChild(newLi);

    inputField.value = '';
}

addButton.addEventListener('click', addTodo);