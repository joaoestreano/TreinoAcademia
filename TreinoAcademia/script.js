// script.js - MESMO CÓDIGO ANTERIOR (funciona perfeitamente)
document.addEventListener('DOMContentLoaded', function() {
    // Elementos do cronômetro
    const minutesDisplay = document.getElementById('minutes');
    const secondsDisplay = document.getElementById('seconds');
    const startBtn = document.getElementById('start-timer');
    const pauseBtn = document.getElementById('pause-timer');
    const resetBtn = document.getElementById('reset-timer');
    const restTimeInput = document.getElementById('rest-time');
    
    // Elementos do seletor de dias
    const dayButtons = document.querySelectorAll('.day-btn');
    const workoutDays = document.querySelectorAll('.workout-day');
    
    // Variáveis do cronômetro
    let timer;
    let isRunning = false;
    let totalSeconds = parseInt(restTimeInput.value);
    
    // Atualizar display do cronômetro
    function updateDisplay() {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        
        minutesDisplay.textContent = minutes.toString().padStart(2, '0');
        secondsDisplay.textContent = seconds.toString().padStart(2, '0');
    }
    
    // Iniciar cronômetro
    function startTimer() {
        if (isRunning) return;
        
        isRunning = true;
        startBtn.disabled = true;
        startBtn.innerHTML = '<i class="fas fa-play"></i> Executando...';
        startBtn.style.backgroundColor = '#8BC34A';
        
        timer = setInterval(() => {
            if (totalSeconds <= 0) {
                clearInterval(timer);
                isRunning = false;
                startBtn.disabled = false;
                startBtn.innerHTML = '<i class="fas fa-play"></i> Iniciar';
                startBtn.style.backgroundColor = '';
                
                // Tocar som de notificação (simulado)
                alert('Tempo de descanso concluído!');
                return;
            }
            
            totalSeconds--;
            updateDisplay();
            
            // Notificação visual nos últimos 10 segundos
            if (totalSeconds <= 10) {
                showTimeNotification();
            }
        }, 1000);
    }
    
    // Pausar cronômetro
    function pauseTimer() {
        if (!isRunning) return;
        
        clearInterval(timer);
        isRunning = false;
        startBtn.disabled = false;
        startBtn.innerHTML = '<i class="fas fa-play"></i> Continuar';
        startBtn.style.backgroundColor = '';
    }
    
    // Resetar cronômetro
    function resetTimer() {
        clearInterval(timer);
        isRunning = false;
        totalSeconds = parseInt(restTimeInput.value);
        updateDisplay();
        
        startBtn.disabled = false;
        startBtn.innerHTML = '<i class="fas fa-play"></i> Iniciar';
        startBtn.style.backgroundColor = '';
    }
    
    // Mudar dia de treino
    function changeDay(day) {
        // Remover classe active de todos os botões
        dayButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Adicionar classe active ao botão clicado
        const activeBtn = document.querySelector(`[data-day="${day}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Esconder todos os dias de treino
        workoutDays.forEach(dayElement => {
            dayElement.classList.remove('active');
        });
        
        // Mostrar o dia de treino correspondente
        const activeDay = document.getElementById(day);
        if (activeDay) {
            activeDay.classList.add('active');
            
            // Scroll suave para o topo do treino
            activeDay.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    // Mostrar notificação de tempo
    function showTimeNotification() {
        // Criar notificação visual
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${totalSeconds <= 5 ? '#FF9800' : '#4CAF50'};
            color: white;
            padding: 15px;
            border-radius: 5px;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease;
        `;
        
        notification.innerHTML = `
            <strong>${totalSeconds <= 5 ? 'Últimos 5 segundos!' : 'Tempo de descanso'}</strong>
            <p>${totalSeconds} segundos restantes</p>
        `;
        
        document.body.appendChild(notification);
        
        // Remover notificação após 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Event listeners para o cronômetro
    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);
    
    // Atualizar tempo quando o valor do input mudar
    restTimeInput.addEventListener('change', function() {
        if (!isRunning) {
            totalSeconds = parseInt(this.value);
            updateDisplay();
        }
    });
    
    // Event listeners para os botões de dia
    dayButtons.forEach(button => {
        button.addEventListener('click', function() {
            const day = this.getAttribute('data-day');
            changeDay(day);
        });
    });
    
    // Inicializar display do cronômetro
    updateDisplay();
    
    // Adicionar estilos CSS para animações
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .completed {
            background-color: #e8f5e9 !important;
            border-left-color: #4CAF50 !important;
        }
        
        .completed h4::after {
            content: " ✓";
            color: #4CAF50;
            font-weight: bold;
        }
    `;
    document.head.appendChild(style);
    
    // Adicionar funcionalidade para marcar exercícios como concluídos
    const exercises = document.querySelectorAll('.exercise');
    exercises.forEach(exercise => {
        exercise.addEventListener('click', function() {
            if (this.classList.contains('completed')) {
                this.classList.remove('completed');
            } else {
                this.classList.add('completed');
                
                // Efeito visual de confirmação
                this.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 300);
            }
        });
    });
    
    // Efeito de digitação para o título (opcional)
    const title = document.querySelector('header h1');
    const originalTitle = title.textContent;
    title.textContent = '';
    
    let i = 0;
    function typeWriter() {
        if (i < originalTitle.length) {
            title.textContent += originalTitle.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    // Iniciar efeito de digitação após um breve delay
    setTimeout(typeWriter, 500);
});