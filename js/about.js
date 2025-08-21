document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('themeToggle');

  // Получаем сохранённую тему или ставим 'white' по умолчанию
  const savedTheme = localStorage.getItem('theme') || 'white';

  // Устанавливаем класс body согласно теме
  document.body.className = savedTheme;

  // Клик по кнопке переключения темы
  themeToggle?.addEventListener('click', () => {
    const current = document.body.className;
    const newTheme = current === 'white' ? 'aqua' : 'white';

    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
    console.log(`Тема переключена на: ${newTheme}`);
  });

  // ... остальной код ...



  // --- Далее остальной код, например, показ данных о фильме и переключение расписания ---

  // Показ данных о фильме
  const savedMovieJSON = localStorage.getItem('card');
  const container = document.getElementById('movie-details');

  if (savedMovieJSON && container) {
    const movie = localStorage.getItem('cardTitle') || 'Без названия';
    const imgCard = localStorage.getItem('cardImg') || '';

    container.innerHTML = `
      <img src="${imgCard}" alt="${movie}" />
      <h1>${movie}</h1>
      <h2>Оценка фильма 10/10</h2>
    `;
  } else if (container) {
    container.textContent = 'Данные о фильме не найдены.';
  }

  // Переключение расписания
  const buttons = document.querySelectorAll('.date-btn');
  const blocks = document.querySelectorAll('.cinema-block');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const label = btn.textContent.trim();
      const blockId = label === 'Сегодня' ? 'today'
                      : label === 'Завтра' ? 'tomorrow'
                      : label.replace('.', '_');

      blocks.forEach(block => {
        block.style.display = block.id === blockId ? 'flex' : 'none';
      });

      console.log("Показано расписание для:", label);
    });
  });

});
