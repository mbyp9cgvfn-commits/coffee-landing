// Автоматическая подстановка года в футер
document.getElementById('year').textContent = new Date().getFullYear();

// Обработка формы
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Останавливаем перезагрузку

    const email = document.getElementById('email').value;
    const name = document.getElementById('name').value;

    // Валидация email на наличие "@" (Требование)
    if (!email.includes('@')) {
        formMessage.textContent = 'Ошибка: Email должен содержать символ "@".';
        formMessage.style.color = 'red';
        return;
    }

    // Успешная отправка
    formMessage.textContent = `Спасибо, ${name}! Мы свяжемся с вами в ближайшее время.`;
    formMessage.style.color = 'green';
    form.reset(); 
});





