function scrollToSection(sectionId) {
    console.log('Функция scrollToSection вызвана для:', sectionId); // Добавь это для проверки
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    } else {
        console.log('Секция с ID', sectionId, 'не найдена');
    }
}
