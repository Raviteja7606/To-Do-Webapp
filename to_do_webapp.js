const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const pendingList = document.getElementById('pendingList');
const completedList = document.getElementById('completedList');

// Add new task
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Please enter a task!");

  addTask(taskText, false);
  taskInput.value = "";
});

function addTask(text, completed, timestamp = new Date().toLocaleString()) {
  const li = document.createElement('li');
  li.innerHTML = `
    <div>
      <span>${text}</span>
      <span class="timestamp">Added: ${timestamp}</span>
    </div>
    <div class="buttons">
      ${!completed ? `<button class="complete">✔</button>` : ""}
      <button class="edit">✏</button>
      <button class="delete">🗑</button>
    </div>
  `;

  if (completed) {
    li.classList.add('completed');
    completedList.appendChild(li);
  } else {
    pendingList.appendChild(li);
  }

  // Complete Task
  const completeBtn = li.querySelector('.complete');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      li.remove();
      addTask(text, true, timestamp + " | Completed: " + new Date().toLocaleString());
    });
  }

  // Edit Task
  const editBtn = li.querySelector('.edit');
  editBtn.addEventListener('click', () => {
    const newText = prompt("Edit your task:", text);
    if (newText) {
      li.querySelector('span').textContent = newText;
    }
  });

  // Delete Task
  const deleteBtn = li.querySelector('.delete');
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });
}
