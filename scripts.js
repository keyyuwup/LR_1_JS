// Завдання 1: Створення списку з літерами імені
const name = 'Каріна';
const nameList = document.getElementById('nameList');

name.split('').forEach(letter => {
    const li = document.createElement('li');
    li.textContent = letter;
    li.addEventListener('mouseover', () => {
        alert(`Це літера ${letter}`);
    });
    nameList.appendChild(li);
});

// Завдання 2: Введення прізвищ та імен
const namesOutput = document.getElementById('namesOutput');

function promptNames() {
    let input;
    do {
        input = prompt("Введіть прізвище та ім'я (або натисніть 'Відміна'):");
        if (input !== null && input.trim() !== '') {
            const p = document.createElement('p');
            p.textContent = input;
            namesOutput.appendChild(p);
        }
    } while (input !== null);
}

promptNames();

// Завдання 3: Блоки з літерами прізвища
const surname = 'Цвіклик';
const lettersContainer = document.getElementById('letters');
const showBlocksBtn = document.getElementById('showBlocks');
let isShowing = false;

showBlocksBtn.addEventListener('click', () => {
    if (isShowing) {
        // Очищаємо контейнер
        lettersContainer.innerHTML = '';
        isShowing = false;
    } else {
        // Додаємо блоки
        surname.split('').forEach(letter => {
            const div = document.createElement('div');
            div.className = 'letter-block';
            div.textContent = letter;
            div.addEventListener('mouseover', () => {
                alert(`Це літера ${letter}`);
            });
            lettersContainer.appendChild(div);
        });
        isShowing = true;
    }
});