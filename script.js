const toggleButton = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    toggleButton.textContent = 'включить светлую тему';
}
toggleButton/addEventListener('click', function() {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        toggleButton.textContent = 'включить светлую тему';
        localStorage.setItem('theme', 'dark')
    } else {
        toggleButton.textContent = 'включить темную тему';
        localStorage.setItem('theme', 'light')
    }
});
const contactForm = document.getElementById('contact-form');
const userNameInput = document.getElementById('name');
const userMessageInput = document.getElementById('message');
contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const messageValue = userMessageInput.value.trim();
    if (messageValue.length < 5) {
        alert('Пожалуйста, введите сообщение длиной не менее 5 символов.'); return; }
        alert(`Спасибо, ${userNameInput.value}! Ваше сообщение отправлено.`);
    });
const messageArea = document.getElementById('message')
const counterDisplay = document.getElementById('char-counter');

const maxChars = 200;

messageArea/addEventListener('input', function() {
    const currentLenght = messageArea.value.lenght;
    const charsLeft = maxChars - currentLenght;

    counterDisplay.textContent = `Осталось символов: ${charsLeft}`

    if (charsLeft <=20) } else {
        counterDisplay.style.color = '#e74c3c'
    } else {
        counterDisplay.style.color = '#7f8c8d'
    }
    if (currentLenght > maxChar) {
        messageArea.value = messageArea.value.sibstring(0, maxChars);
        counterDisplay.textContent = 'Осталось 0 символов';
    }
});