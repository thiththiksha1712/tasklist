const list = document.getElementById('list');
const form = document.getElementById('form');
const input = document.getElementById('text');
const message = document.getElementById('message');

// Load saved tasks when the page opens.
let tasks = [];
try {
    const saved = JSON.parse(localStorage.getItem('practice-tasks') || '[]');
    if (Array.isArray(saved)) {
        tasks = saved.filter(task => typeof task === 'string');
    }
} catch (error) {
    tasks = [];
}

// Save the current task list in the browser.
function save() {
    try {
        localStorage.setItem('practice-tasks', JSON.stringify(tasks));
    } catch (error) {
        message.textContent = 'Could not save tasks in this browser.';
    }
}

// Display all tasks and create a Delete button for each one.
function render() {
    list.replaceChildren();

    tasks.forEach((taskText, index) => {
        const row = document.createElement('li');
        row.textContent = taskText;

        const button = document.createElement('button');
        button.textContent = 'Delete';
        button.type = 'button';
        button.addEventListener('click', () => {
            tasks.splice(index, 1);
            save();
            render();
            message.textContent = 'Task deleted.';
        });

        row.append(button);
        list.append(row);
    });
}

// Add a task only when the input is not blank.
form.addEventListener('submit', event => {
    event.preventDefault();

    const taskText = input.value.trim();

    if (taskText === '') {
        message.textContent = 'Please enter a task before adding.';
        input.focus();
        return;
    }

    tasks.push(taskText);
    save();
    render();
    input.value = '';
    message.textContent = 'Task added and saved.';
    input.focus();
});

// Show saved tasks when the page first loads.
render();
