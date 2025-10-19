
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', addTask);

function addTask() {
  const taskName = document.getElementById('task-name').value.trim();
  const taskDateTime = document.getElementById('task-datetime').value;

  if (taskName === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');

  const taskInfo = document.createElement('div');
  taskInfo.classList.add('task-info');
  taskInfo.innerHTML = <><strong>${taskName}</strong><br><small>${taskDateTime || 'No date set'}</small>;

      const completeBtn = document.createElement('button');
      completeBtn.textContent = '✔';
      completeBtn.classList.add('action-btn');
      completeBtn.onclick = () => {taskInfo.classList.toggle('completed')};
      };

      const editBtn = document.createElement('button');
      editBtn.textContent = '✏';
      editBtn.classList.add('action-btn');
      editBtn.onclick = () => editTask(taskInfo);

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = '🗑';
      deleteBtn.classList.add('action-btn');
      deleteBtn.onclick = () => li.remove();

      li.append(taskInfo, completeBtn, editBtn, deleteBtn);
      taskList.appendChild(li);

      document.getElementById('task-name').value = '';
      document.getElementById('task-datetime').value = '';
      }

      function editTask(taskInfo) { }
      const currentText = taskInfo.querySelector('strong').innerText;
      const currentDate = taskInfo.querySelector('small').innerText;

      const newText = prompt('Edit task name:', currentText);
      const newDate = prompt('Edit date/time:', currentDate);

      if (newText !== null && newText.trim() !== '') {taskInfo.querySelector('strong').innerText = newText};
      }
      if (newDate !== null && newDate.trim() !== '') {taskInfo.querySelector('small').innerText = newDate};
      }
      }</></>