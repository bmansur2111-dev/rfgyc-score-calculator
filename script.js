function calculateScore() {
    let score = 0;
    
    // Определяем категорию
    const category = document.querySelector('input[name="category"]:checked').value;
    
    // Показываем/скрываем поля для Senior
    const seniorFields = document.querySelectorAll('.senior-only');
    seniorFields.forEach(field => {
        if (category === 'senior') {
            field.classList.remove('hidden');
        } else {
            field.classList.add('hidden');
        }
    });

    // Массив для обработки грядок
    const plots = ['gray', 'green', 'orange'];
    
    plots.forEach(color => {
        const isActive = document.getElementById(`${color}_active`).checked;
        const successSeeds = parseInt(document.getElementById(`${color}_success`).value) || 0;
        const isWatered = document.getElementById(`${color}_water`).checked;

        if (isActive) {
            if (category === 'junior') {
                // Junior: +10 за семя на правильной грядке
                score += successSeeds * 10;
                
                // Полив: +30 если полита и есть хотя бы 1 семя
                if (isWatered && successSeeds > 0) {
                    score += 30;
                }
            } else {
                // Senior
                const wrongZoneSeeds = parseInt(document.getElementById(`${color}_wrong_zone`).value) || 0;
                const wrongColorSeeds = parseInt(document.getElementById(`${color}_wrong_color`).value) || 0;
                
                // На правильной грядке + в нужной ячейке
                score += successSeeds * 15; // (5 за цвет + 10 за зону)
                // На правильной грядке, но не в ячейке
                score += wrongZoneSeeds * 5; // (5 за цвет + 0 за зону)
                // Ошибочный цвет семени
                score -= wrongColorSeeds * 5;

                // Полив в Senior
                if (isWatered) {
                    if (successSeeds > 0 || wrongZoneSeeds > 0) {
                        score += 30; // Полив грядки с семенами
                    } else {
                        score -= 10; // Полив пустой грядки
                    }
                }
            }
        }
    });

    // Миссия 2: Фрукты
    const redFruits = parseInt(document.getElementById('fruits_red').value) || 0;
    const blackFruits = parseInt(document.getElementById('fruits_black').value) || 0;

    // Сдвиг и доставка на базу (для обеих категорий +10 за каждый правильный фрукт)
    score += redFruits * 10;
    score += blackFruits * 15; // 5 за сдвиг + 10 за доставку в Waste

    if (category === 'senior') {
        const wrongRed = parseInt(document.getElementById('wrong_red').value) || 0;
        const wrongBlack = parseInt(document.getElementById('wrong_black').value) || 0;
        const wrongGreen = parseInt(document.getElementById('wrong_green').value) || 0;

        score -= wrongRed * 5;
        score -= wrongBlack * 10;
        score -= wrongGreen * 5;
    }

    // Общие штрафы (-20 за каждый)
    const penaltiesCount = parseInt(document.getElementById('penalties_count').value) || 0;
    score -= penaltiesCount * 20;

    // Выводим результат (не даем уйти в минус ниже нуля, если нужно, или оставляем реальный)
    document.getElementById('total_points').innerText = score;
}

// Первичный запуск при загрузке страницы
window.onload = calculateScore;