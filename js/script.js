// ===== ДАННЫЕ (МАССИВЫ ОБЪЕКТОВ) =====
// Массив курсов
const coursesData = [
    {
        id: 1,
        title: "Frontend-разработчик",
        category: "web",
        duration: "4 месяца",
        description: "HTML, CSS, JavaScript, React. Создание современных сайтов.",
        price: 35000,
        icon: "💻"
    },
    {
        id: 2,
        title: "Backend-разработчик (Python)",
        category: "web",
        duration: "5 месяцев",
        description: "Python, Django, базы данных, API. Серверная логика.",
        price: 38000,
        icon: "🐍"
    },
    {
        id: 3,
        title: "UI/UX Дизайн",
        category: "design",
        duration: "3 месяца",
        description: "Figma, прототипирование, дизайн-системы.",
        price: 28000,
        icon: "🎨"
    },
    {
        id: 4,
        title: "Графический дизайн",
        category: "design",
        duration: "4 месяца",
        description: "Photoshop, Illustrator, создание фирменного стиля.",
        price: 30000,
        icon: "🖌️"
    },
    {
        id: 5,
        title: "SMM-менеджер",
        category: "marketing",
        duration: "3 месяца",
        description: "Ведение соцсетей, создание контента, таргет.",
        price: 25000,
        icon: "📱"
    },
    {
        id: 6,
        title: "SEO-специалист",
        category: "marketing",
        duration: "4 месяца",
        description: "Оптимизация сайтов, аналитика, рост трафика.",
        price: 27000,
        icon: "🔍"
    }
];

// Массив преподавателей
const teachersData = [
    {
        id: 1,
        name: "Анна Иванова",
        speciality: "Эксперт по JavaScript",
        experience: "Опыт 8 лет",
        photo: "teacher1.jpg"
    },
    {
        id: 2,
        name: "Дмитрий Петров",
        speciality: "Старший дизайнер в Яндекс",
        experience: "Опыт 10 лет",
        photo: "teacher2.jpg"
    },
    {
        id: 3,
        name: "Елена Смирнова",
        speciality: "Head of SMM в агентстве",
        experience: "Опыт 6 лет",
        photo: "teacher3.jpg"
    }
];

// ===== ФУНКЦИЯ ОТРИСОВКИ КУРСОВ =====
function renderCourses(filter = 'all') {
    const container = document.getElementById('coursesGrid');
    if (!container) return;
    
    // Фильтрация массива объектов
    let filteredCourses = coursesData;
    if (filter !== 'all') {
        filteredCourses = coursesData.filter(course => course.category === filter);
    }
    
    // Генерация HTML
    const coursesHTML = filteredCourses.map(course => `
        <article class="course-card">
            <div class="course-icon">${course.icon}</div>
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <div class="course-info">
                <span>⏱ ${course.duration}</span>
                <span>💰 ${course.price.toLocaleString()} ₽</span>
            </div>
            <button class="btn-enroll" data-course="${course.title}">Записаться →</button>
        </article>
    `).join('');
    
    container.innerHTML = coursesHTML;
    
    // Добавляем обработчики для кнопок "Записаться" (прокрутка к форме)
    document.querySelectorAll('.btn-enroll').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const courseName = this.getAttribute('data-course');
            const courseSelect = document.getElementById('course');
            if (courseSelect) {
                // Пытаемся найти и выбрать курс в выпадающем списке
                for (let i = 0; i < courseSelect.options.length; i++) {
                    if (courseSelect.options[i].value === courseName) {
                        courseSelect.selectedIndex = i;
                        break;
                    }
                }
            }
            // Плавная прокрутка к форме
            const formSection = document.getElementById('contact');
            if (formSection) {
                formSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ===== ФУНКЦИЯ ОТРИСОВКИ ПРЕПОДАВАТЕЛЕЙ =====
function renderTeachers() {
    const container = document.getElementById('teachersGrid');
    if (!container) return;
    
    const teachersHTML = teachersData.map(teacher => `
        <div class="teacher-card">
            <div class="teacher-photo">
                <img src="img/${teacher.photo}" alt="${teacher.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
            </div>
            <h3>${teacher.name}</h3>
            <p class="teacher-spec">${teacher.speciality}</p>
            <p class="teacher-exp">${teacher.experience}</p>
        </div>
    `).join('');
    
    container.innerHTML = teachersHTML;
}

// ===== ФУНКЦИЯ ЗАПОЛНЕНИЯ ВЫПАДАЮЩЕГО СПИСКА КУРСОВ =====
function populateCourseSelect() {
    const select = document.getElementById('course');
    if (!select) return;
    
    // Очищаем, оставляя только первый пустой option
    select.innerHTML = '<option value="">— Выберите из списка —</option>';
    
    coursesData.forEach(course => {
        const option = document.createElement('option');
        option.value = course.title;
        option.textContent = `${course.title} (${course.duration})`;
        select.appendChild(option);
    });
}

// ===== ИНИЦИАЛИЗАЦИЯ ФИЛЬТРОВ =====
function initFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (!filterButtons.length) return;
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // 1. Убираем active у всех
            filterButtons.forEach(b => b.classList.remove('active'));
            // 2. Добавляем active текущему
            this.classList.add('active');
            // 3. Получаем категорию
            const filterValue = this.getAttribute('data-filter');
            // 4. Перерисовываем курсы
            renderCourses(filterValue);
        });
    });
}

// ===== ИНИЦИАЛИЗАЦИЯ ФОРМЫ (Валидация) =====
function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Отменяем реальную отправку
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const course = document.getElementById('course').value;
        
        // Валидация
        if (name === '') {
            alert('❌ Пожалуйста, введите ваше имя');
            return;
        }
        
        if (phone === '') {
            alert('❌ Пожалуйста, введите номер телефона');
            return;
        }
        
        if (course === '') {
            alert('❌ Пожалуйста, выберите курс из списка');
            return;
        }
        
        // Имитация успешной отправки
        alert(`✅ Спасибо, ${name}! Ваша заявка на курс "${course}" принята.\nМы свяжемся с вами по телефону ${phone} в ближайшее время.`);
        
        // Очистка формы
        form.reset();
    });
}

// ===== МОБИЛЬНОЕ МЕНЮ (бургер) =====
function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.querySelector('.nav-menu');
    if (!menuBtn || !navMenu) return;
    
    menuBtn.addEventListener('click', function() {
        if (navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '70px';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.backgroundColor = 'white';
            navMenu.style.padding = '20px';
            navMenu.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        }
    });
    
    // При ресайзе окна сбрасываем, если стало больше 768px
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.style.display = '';
            navMenu.style.position = '';
        } else {
            navMenu.style.display = 'none';
        }
    });
}

// ===== ГЛАВНАЯ ФУНКЦИЯ ИНИЦИАЛИЗАЦИИ ПРИ ЗАГРУЗКЕ =====
function initApp() {
    renderCourses('all');       // Показать все курсы
    renderTeachers();            // Показать преподавателей
    populateCourseSelect();      // Заполнить выпадающий список
    initFilters();               // Активировать кнопки фильтра
    initForm();                  // Активировать валидацию формы
    initMobileMenu();            // Активировать мобильное меню
}

// Запускаем приложение после полной загрузки DOM
document.addEventListener('DOMContentLoaded', initApp);