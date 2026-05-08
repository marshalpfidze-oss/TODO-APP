const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let allTodos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodos();

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addTodo();
});

function addTodo() {
    const text = todoInput.value.trim();

    if (text === "") return;

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    allTodos.push(newTodo);

    todoInput.value = "";

    saveAndRender();
}

function renderTodos() {
    todoList.innerHTML = "";

    allTodos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "todo";
li.innerHTML = `
    <div class="todo-left">
        <input type="checkbox" id="${todo.id}" ${todo.completed ? "checked" : ""}>
        <label class="custom-checkbox" for="${todo.id}"></label>

        <label class="todo-text" for="${todo.id}">
            ${todo.text}
        </label>
    </div>

   <button class="delete-button">
    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px">
        <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Z"/>
    </svg>
</button>
`;

        // checkbox logic
        const checkbox = li.querySelector("input");
        checkbox.addEventListener("change", () => {
            todo.completed = checkbox.checked;
            saveAndRender();
        });

        // delete logic (red flash BEFORE delete)
        const deleteBtn = li.querySelector(".delete-button");

        deleteBtn.addEventListener("click", () => {
            deleteBtn.classList.add("delete-warning");

            setTimeout(() => {
                allTodos = allTodos.filter(t => t.id !== todo.id);
                saveAndRender();
            }, 150);
        });

        todoList.appendChild(li);
    });
}

function saveAndRender() {
    localStorage.setItem("todos", JSON.stringify(allTodos));
    renderTodos();
}