// Sekundomer funktsiyalari
let startTime;
let elapsedTime = 0;
let timerInterval;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

function formatTime(ms) {
    let date = new Date(ms);
    let hours = date.getUTCHours().toString().padStart(2, '0');
    let minutes = date.getUTCMinutes().toString().padStart(2, '0');
    let seconds = date.getUTCSeconds().toString().padStart(2, '0');
    let milliseconds = Math.floor(date.getUTCMilliseconds() / 10).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(function () {
        elapsedTime = Date.now() - startTime;
        display.textContent = formatTime(elapsedTime);
    }, 10);

    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = false;
    
    // Tugma animatsiyasi
    startBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        startBtn.style.transform = '';
    }, 100);
}

function stopTimer() {
    clearInterval(timerInterval);
    startBtn.disabled = false;
    stopBtn.disabled = true;
    
    // Tugma animatsiyasi
    stopBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        stopBtn.style.transform = '';
    }, 100);
}

function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    display.textContent = '00:00:00.00';
    startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = true;
    
    // Tugma animatsiyasi
    resetBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        resetBtn.style.transform = '';
    }, 100);
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Dastlabki holat
stopBtn.disabled = true;
resetBtn.disabled = true;

// To-Do List funktsiyalari
document.addEventListener('DOMContentLoaded', function () {
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const completedCountEl = document.getElementById('completedCount');
    const totalCountEl = document.getElementById('totalCount');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let currentFilter = 'all';

    // Dasturni ishga tushirish
    init();

    // Vazifa qo'shish
    addBtn.addEventListener('click', addTask);

    // Filtrlash
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTasks();
            
            // Tugma animatsiyasi
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 100);
        });
    });

    function init() {
        renderTasks();
        updateCounter();
    }

    function addTask() {
        const taskText = prompt('Yangi vazifani kiriting:');
        if (taskText && taskText.trim() !== '') {
            const newTask = {
                id: Date.now(),
                text: taskText.trim(),
                completed: false
            };
            tasks.push(newTask);
            saveTasks();
            renderTasks();
            updateCounter();
            
            // Tugma animatsiyasi
            addBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                addBtn.style.transform = '';
            }, 100);
        }
    }

    function renderTasks() {
        taskList.innerHTML = '';

        let filteredTasks = tasks;
        if (currentFilter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        } else if (currentFilter === 'uncompleted') {
            filteredTasks = tasks.filter(task => !task.completed);
        }

        if (filteredTasks.length === 0) {
            const emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            emptyState.textContent = currentFilter === 'all'
                ? 'Hozircha vazifalar mavjud emas'
                : currentFilter === 'completed'
                    ? 'Bajarilgan vazifalar mavjud emas'
                    : 'Barcha vazifalar bajarilgan';
            taskList.appendChild(emptyState);
            return;
        }

        filteredTasks.forEach(task => {
            const taskEl = document.createElement('li');
            taskEl.className = `task ${task.completed ? 'done' : ''}`;
            taskEl.dataset.id = task.id;

            taskEl.innerHTML = `
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button class="task-btn done-btn" title="Bajarilgan deb belgilash">
                        <i class="fas fa-check"></i>
                    </button>
                    <button class="task-btn delete-btn" title="O'chirish">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;

            taskList.appendChild(taskEl);

            // Bajarilgan deb belgilash
            const doneBtn = taskEl.querySelector('.done-btn');
            doneBtn.addEventListener('click', () => toggleTaskCompletion(task.id));

            // O'chirish
            const deleteBtn = taskEl.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(task.id));
        });
    }

    function toggleTaskCompletion(taskId) {
        const taskIndex = tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            saveTasks();
            renderTasks();
            updateCounter();
        }
    }

    function deleteTask(taskId) {
        if (confirm('Bu vazifani o\'chirishni istaysizmi?')) {
            tasks = tasks.filter(task => task.id !== taskId);
            saveTasks();
            renderTasks();
            updateCounter();
        }
    }

    function updateCounter() {
        const completed = tasks.filter(task => task.completed).length;
        const total = tasks.length;
        completedCountEl.textContent = completed;
        totalCountEl.textContent = total;
    }

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
});