import { fetchTasks } from './api.js';

const tasksContainer = document.getElementById('tasks');

function createTimer(element) {
    let seconds = 0;
    let intervalId = null;

    return function () {
        if (intervalId !== null) return;

        intervalId = setInterval(() => {
            seconds++;
            element.textContent = seconds;
        }, 1000);
    };
}

async function init() {
    try {
        const tasks = await fetchTasks();

        tasks.forEach(({ id, title, completed }) => {
            const card = document.createElement('div');
            card.className = 'task-card';

            const status = completed ? 'Виконано' : 'Не виконано';

            card.innerHTML = `
                <h3>${title}</h3>
                <p>Статус: ${status}</p>
                <div class="timer">0</div>
                <button>Start</button>
            `;

            const timerElement = card.querySelector('.timer');
            const button = card.querySelector('button');

            const startTimer = createTimer(timerElement);
            button.addEventListener('click', startTimer);

            tasksContainer.appendChild(card);
        });
    } catch {
        tasksContainer.innerHTML = '<p>Помилка завантаження</p>';
    }
}

init();
