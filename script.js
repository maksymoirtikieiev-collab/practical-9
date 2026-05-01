
const myForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-name');
const categorySelect = document.getElementById('task-category');
const container = document.getElementById('cards-container');


let myTasks = [];


document.addEventListener('DOMContentLoaded', () => {
    const data = localStorage.getItem('mySavedTasks');
    if (data) {
        myTasks = JSON.parse(data);
        renderTasks();
    }
});


function saveToStorage() {
    localStorage.setItem('mySavedTasks', JSON.stringify(myTasks));
}


function renderTasks() {
    container.innerHTML = '';

    myTasks.forEach((item) => {
        const itemBlock = document.createElement('div');
        itemBlock.classList.add('task-card');

        itemBlock.innerHTML = `
            <div class="task-details">
                <span class="task-title">${item.name}</span>
                <span class="task-category">${item.category}</span>
                <span class="creation-time">Час: ${item.timestamp}</span>
            </div>
            <button class="remove-btn" onclick="removeItem('${item.id}')">Видалити</button>
        `;

        container.appendChild(itemBlock);
    });
}


myForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameValue = taskInput.value.trim();
    const categoryValue = categorySelect.value;

    const date = new Date();
    const formattedTime = date.toLocaleTimeString('uk-UA', {
        hour: '2-digit',
        minute: '2-digit'
    });

    const newItem = {
        id: Date.now().toString(), 
        name: nameValue,
        category: categoryValue,
        timestamp: formattedTime
    };

    myTasks.push(newItem);
    saveToStorage();
    renderTasks();

    myForm.reset();
});


function removeItem(id) {
    myTasks = myTasks.filter(item => item.id !== id);
    saveToStorage();
    renderTasks();
}