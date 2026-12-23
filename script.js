
const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList = document.getElementById("todoList");
const count = document.getElementById("count");

let todos = [];
let draggedItem = null;

// ToDoを追加
addButton.addEventListener("click", addTodo);

todoInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTodo();
    }
});

function addTodo() {
    const text = todoInput.value.trim();

    if (text === "") return;

    todos.push(text);
    todoInput.value = "";

    renderTodos();
}

// ToDoを表示
function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");

        li.draggable = true;
        li.dataset.index = index;
        li.className = "todo-item";

        const span = document.createElement("span");
        span.textContent = todo;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "削除";

        deleteButton.addEventListener("click", function() {
            todos.splice(index, 1);
            renderTodos();
        });

        li.appendChild(span);
        li.appendChild(deleteButton);

        // ドラッグ開始
        li.addEventListener("dragstart", function() {
            draggedItem = index;
            li.classList.add("dragging");
        });

        // ドラッグ終了
        li.addEventListener("dragend", function() {
            li.classList.remove("dragging");
        });

        // ドラッグしている要素を受け入れる
        li.addEventListener("dragover", function(event) {
            event.preventDefault();
        });

        // ドロップしたときに並び替え
        li.addEventListener("drop", function(event) {
            event.preventDefault();

            if (draggedItem === null || draggedItem === index) return;

            const movedTodo = todos.splice(draggedItem, 1)[0];
            todos.splice(index, 0, movedTodo);

            draggedItem = null;
            renderTodos();
        });

        todoList.appendChild(li);
    });

    count.textContent =
        `残り ${todos.length} 件（全部で ${todos.length} 件）`;
}

const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");

let snowflakes = [];

// 画面の大きさに合わせる
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// 雪を作る
function createSnowflakes() {
    snowflakes = [];

    for (let i = 0; i < 100; i++) {
        snowflakes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 1,
            speed: Math.random() * 1.5 + 0.5,
            wind: Math.random() * 0.5 - 0.25,
            opacity: Math.random() * 0.5 + 0.3
        });
    }
}

// 雪を描く
function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    snowflakes.forEach((snow) => {
        ctx.beginPath();

        ctx.arc(
            snow.x,
            snow.y,
            snow.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255, 255, 255, ${snow.opacity})`;
        ctx.fill();

        // 雪を下に移動させる
        snow.y += snow.speed;
        snow.x += snow.wind;

        // 画面の下に行ったら上に戻す
        if (snow.y > canvas.height) {
            snow.y = -snow.radius;
            snow.x = Math.random() * canvas.width;
        }

        // 左右の端から出ないようにする
        if (snow.x > canvas.width) {
            snow.x = 0;
        }

        if (snow.x < 0) {
            snow.x = canvas.width;
        }
    });

    requestAnimationFrame(drawSnow);
}

// 初期設定
resizeCanvas();
createSnowflakes();
drawSnow();

// 画面サイズ変更に対応
window.addEventListener("resize", () => {
    resizeCanvas();
    createSnowflakes();
});
for (let i = 0; i < 100; i++) {