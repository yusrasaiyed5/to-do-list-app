const todoInput = document.getElementById('todo-input');
const todoButton = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const noTasks = document.getElementById('no-tasks');
  

todoButton.onclick = () => {
    if (todoInput.value === '') {
    alert('Please enter a task before adding it to the list.');
    return;
  }

    let addTask = document.createElement('li');
    addTask.textContent = todoInput.value;
    addTask.style.fontWeight = 'bold';
    addTask.style.color = '#2e0b0d';
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.style.marginLeft = '10px';
    deleteBtn.style.marginTop = '10px';
    deleteBtn.onclick = () => {
        taskList.removeChild(addTask);
        if (taskList.children.length === 0) {
            noTasks.style.display = 'block';
        }
    }
    addTask.appendChild(deleteBtn);
    taskList.appendChild(addTask);
    noTasks.style.display = 'none';
    todoInput.value = '';   
    
}
 
