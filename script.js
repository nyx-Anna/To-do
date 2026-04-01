// localStroage.getItem("tasks") -> gets saved data and JSON.Parse() -> converts string to array and ||[] -> if nothing exists then empty array.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// coverts array into string and saves it in browser.
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// clears UI first.
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  // goes one by one
  tasks.forEach((task, index) => {
    // create list item
    const li = document.createElement("li");
    // content(shows: task text, click-> mark complete , button -> delete)
    li.innerHTML = `
      <span onclick="toggleTask(${index})" class="${task.completed ? 'completed' : ''}">
        ${task.text}
      </span>
      <button onclick="deleteTask(${index})">❌</button>
    `;
    // add to screen
    list.appendChild(li);
  });
}

// Add task
function addTask() {
  // get User inputs
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  // prevents empty task
  if (text === "") return;
  
  //add to array 
  tasks.push({ text: text, completed: false });
  // reset input
  input.value = "";

  // Save + display
  saveTasks();
  renderTasks();
}

// Delete task(remove 1 item)
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// toggle task(complete/incomplete)
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// runs when page loads and shows saved tasks
renderTasks();