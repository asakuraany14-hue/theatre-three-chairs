document.addEventListener('DOMContentLoaded', function() {
    // Галерея с фильтрами
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                galleryItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // FAQ аккордеон
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const toggle = this.querySelector('.faq-toggle');
            
            document.querySelectorAll('.faq-answer').forEach(item => {
                if (item !== answer) {
                    item.classList.remove('active');
                    item.previousElementSibling.querySelector('.faq-toggle').textContent = '+';
                }
            });
            
            answer.classList.toggle('active');
            toggle.textContent = answer.classList.contains('active') ? '−' : '+';
        });
    });
    
    // Валидация форм
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function validatePhone(phone) {
        const re = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
        return re.test(phone);
    }
    
    // Форма обратной связи
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contact-name');
            const email = document.getElementById('contact-email');
            const message = document.getElementById('contact-message');
            
            let isValid = true;
            
            if (!name.value.trim()) {
                name.classList.add('is-invalid');
                isValid = false;
            } else {
                name.classList.remove('is-invalid');
            }
            
            if (!validateEmail(email.value.trim())) {
                email.classList.add('is-invalid');
                isValid = false;
            } else {
                email.classList.remove('is-invalid');
            }
            
            if (!message.value.trim()) {
                message.classList.add('is-invalid');
                isValid = false;
            } else {
                message.classList.remove('is-invalid');
            }
            
            if (isValid) {
                alert('Сообщение отправлено! Мы ответим вам в ближайшее время.');
                contactForm.reset();
            }
        });
    }
    
    // Форма регистрации на мастер-классы
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const course = document.getElementById('course');
            const agreement = document.getElementById('agreement');
            
            let isValid = true;
            
            // Простая валидация
            if (!name.value.trim()) {
                name.classList.add('is-invalid');
                isValid = false;
            } else {
                name.classList.remove('is-invalid');
            }
            
            if (!validateEmail(email.value.trim())) {
                email.classList.add('is-invalid');
                isValid = false;
            } else {
                email.classList.remove('is-invalid');
            }
            
            if (!validatePhone(phone.value.trim())) {
                phone.classList.add('is-invalid');
                isValid = false;
            } else {
                phone.classList.remove('is-invalid');
            }
            
            if (!course.value) {
                course.classList.add('is-invalid');
                isValid = false;
            } else {
                course.classList.remove('is-invalid');
            }
            
            if (!agreement.checked) {
                agreement.classList.add('is-invalid');
                isValid = false;
            } else {
                agreement.classList.remove('is-invalid');
            }
            
            if (isValid) {
                alert('Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.');
                registrationForm.reset();
            }
        });
    }
    
    // Покупка билетов
    const playOptions = document.querySelectorAll('.btn-select-play');
    const selectedPlayElement = document.getElementById('selectedPlay');
    const seats = document.querySelectorAll('.seat.available');
    const ticketForm = document.getElementById('ticketForm');
    
    let selectedSeats = [];
    
    if (playOptions.length > 0) {
        playOptions.forEach(option => {
            option.addEventListener('click', function() {
                const playCard = this.closest('.play-option');
                const play = playCard.getAttribute('data-play');
                const date = playCard.querySelector('.play-date').textContent;
                const price = playCard.querySelector('.play-price').textContent;
                
                selectedPlayElement.innerHTML = `
                    <h4>${play}</h4>
                    <p>${date}</p>
                    <p class="play-price">${price}</p>
                `;
                
                // Сбрасываем выбранные места при смене спектакля
                selectedSeats = [];
                updateSelectedSeats();
            });
        });
    }
    
    if (seats.length > 0) {
        seats.forEach(seat => {
            seat.addEventListener('click', function() {
                const seatNumber = this.textContent;
                const seatRow = this.closest('.seat-row').querySelector('.row-label').textContent;
                const seatPrice = parseInt(this.getAttribute('data-price'));
                
                const seatIndex = selectedSeats.findIndex(s => 
                    s.number === seatNumber && s.row === seatRow
                );
                
                if (seatIndex > -1) {
                    selectedSeats.splice(seatIndex, 1);
                    this.classList.remove('selected');
                    this.classList.add('available');
                } else {
                    selectedSeats.push({
                        number: seatNumber,
                        row: seatRow,
                        price: seatPrice
                    });
                    this.classList.remove('available');
                    this.classList.add('selected');
                }
                
                updateSelectedSeats();
            });
        });
    }
    
    function updateSelectedSeats() {
        const selectedSeatsElement = document.getElementById('selectedSeats');
        const totalAmountElement = document.getElementById('totalAmount');
        
        if (!selectedSeatsElement || !totalAmountElement) return;
        
        if (selectedSeats.length === 0) {
            selectedSeatsElement.textContent = 'Не выбраны';
            totalAmountElement.textContent = '0 руб.';
            return;
        }
        
        const seatsList = selectedSeats.map(seat => 
            `${seat.row}, место ${seat.number}`
        ).join('; ');
        
        selectedSeatsElement.textContent = seatsList;
        
        const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
        totalAmountElement.textContent = `${totalAmount} руб.`;
    }
    
    if (ticketForm) {
        ticketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Простая валидация
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const email = document.getElementById('email');
            
            let isValid = true;
            
            [name, phone, email].forEach(input => {
                if (!input.value.trim()) {
                    input.classList.add('is-invalid');
                    isValid = false;
                } else {
                    input.classList.remove('is-invalid');
                }
            });
            
            if (isValid) {
                alert('Билеты успешно забронированы! На ваш email отправлено подтверждение.');
                ticketForm.reset();
                selectedSeats = [];
                updateSelectedSeats();
            }
        });
    }
    
    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                }
            }
        });
    });
});