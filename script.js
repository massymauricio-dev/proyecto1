// Funcionalidad para la página de emergencias médicas
document.addEventListener('DOMContentLoaded', function() {
    // Efecto de hover en los botones de emergencia
    const emergencyButtons = document.querySelectorAll('.emergency-btn');
    
    emergencyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const emergencyType = this.textContent;
            console.log('Emergencia seleccionada:', emergencyType);
            
            // Aquí puedes agregar lógica para mostrar más información
            alert(`Información sobre: ${emergencyType}\n\nPara más detalles, contacte a la línea de emergencia al 911.`);
        });
    });

    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 200;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efecto de parallax suave en el banner
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const banner = document.querySelector('.hero-banner');
        if (banner) {
            banner.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Animación de entrada para las tarjetas
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar todas las tarjetas
    document.querySelectorAll('.service-card, .protocol-card, .contact-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Simulación de actualización en tiempo real para emergencias críticas
    const criticalButton = document.querySelector('.emergency-btn.critical');
    if (criticalButton) {
        setInterval(() => {
            // Efecto visual de actualización
            criticalButton.style.transform = 'scale(1.05)';
            setTimeout(() => {
                criticalButton.style.transform = '';
            }, 200);
        }, 3000);
    }

    // ========== CHATBOT FUNCTIONALITY ==========
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotMessages = document.getElementById('chatbot-messages');
    const chatbotBadge = document.querySelector('.chatbot-badge');

    // Base de conocimiento del chatbot para emergencias médicas
    const chatbotResponses = {
        'emergencia': {
            response: '🚨 Para emergencias médicas, llama inmediatamente al 911. Si es una emergencia crítica, no esperes. Nuestro equipo está disponible 24/7 para atenderte.',
            keywords: ['emergencia', 'urgencia', 'urgente', 'emergencias', 'crítico', 'crítica']
        },
        'horario': {
            response: '🕐 Nuestro servicio de emergencias está disponible las 24 horas, los 7 días de la semana. No cerramos nunca. Para consultas no urgentes, puedes contactarnos de lunes a viernes de 8:00 AM a 6:00 PM.',
            keywords: ['horario', 'horarios', 'abierto', 'cerrado', 'disponible', 'cuándo', 'hora']
        },
        'servicios': {
            response: '🏥 Ofrecemos: Ambulancias 24/7, Salas de Emergencia, Equipos Móviles, Línea de Emergencia, Laboratorio de Urgencias y Farmacia de Emergencia. ¿Te gustaría más información sobre algún servicio específico?',
            keywords: ['servicios', 'servicio', 'qué ofrecen', 'qué hacen', 'atención']
        },
        'ambulancia': {
            response: '🚑 Nuestras ambulancias están equipadas con tecnología médica avanzada y personal especializado. Están disponibles las 24 horas. Para solicitar una ambulancia, llama al 911.',
            keywords: ['ambulancia', 'ambulancias', 'traslado', 'trasladar']
        },
        'covid': {
            response: '🦠 Para información sobre COVID-19, síntomas o pruebas, puedes contactarnos. Si tienes síntomas graves como dificultad para respirar, llama al 911 inmediatamente.',
            keywords: ['covid', 'coronavirus', 'covid-19']
        },
        'dengue': {
            response: '🦟 El dengue es una enfermedad transmitida por mosquitos. Si presentas fiebre alta, dolor de cabeza intenso, dolor detrás de los ojos, o sangrado, busca atención médica inmediata.',
            keywords: ['dengue', 'fiebre', 'mosquito']
        },
        'contacto': {
            response: '📞 Puedes contactarnos de las siguientes formas:\n• Línea de Emergencia: 911 (24/7)\n• Teléfono Directo: +51 XXX XXX XXX\n• Email: emergencias@hospital.com\n• Ubicación: Hospital Jatun Jampina Wasi Daniel B. Monte',
            keywords: ['contacto', 'contactar', 'teléfono', 'email', 'dirección', 'ubicación', 'dónde']
        },
        'protocolo': {
            response: '📋 Nuestros protocolos incluyen: Respuesta Inmediata (evaluación en menos de 5 min), Protocolo de Traslado (estabilización y monitoreo), y Protocolo de Emergencias Masivas. ¿Necesitas información sobre algún protocolo específico?',
            keywords: ['protocolo', 'protocolos', 'procedimiento', 'cómo funciona']
        },
        'default': {
            response: 'Gracias por tu consulta. Para información más específica o en caso de emergencia, te recomiendo:\n\n🚨 Si es URGENTE: Llama al 911\n📞 Para consultas: +51 XXX XXX XXX\n📧 Email: emergencias@hospital.com\n\n¿Hay algo más en lo que pueda ayudarte?'
        }
    };

    // Función para agregar mensaje al chat
    function addMessage(text, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        
        const textP = document.createElement('p');
        textP.textContent = text;
        contentDiv.appendChild(textP);
        
        messageDiv.appendChild(contentDiv);
        chatbotMessages.appendChild(messageDiv);
        
        // Scroll automático al último mensaje
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Función para obtener respuesta del bot
    function getBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase().trim();
        
        // Buscar coincidencias en las respuestas
        for (const [key, data] of Object.entries(chatbotResponses)) {
            if (key === 'default') continue;
            
            for (const keyword of data.keywords) {
                if (lowerMessage.includes(keyword)) {
                    return data.response;
                }
            }
        }
        
        // Si no hay coincidencia, respuesta por defecto
        return chatbotResponses.default.response;
    }

    // Función para enviar mensaje
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message === '') return;
        
        // Agregar mensaje del usuario
        addMessage(message, true);
        chatbotInput.value = '';
        
        // Ocultar badge si está visible
        if (chatbotBadge) {
            chatbotBadge.style.display = 'none';
        }
        
        // Simular delay de respuesta (más realista)
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, false);
        }, 800);
    }

    // Event Listeners
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
        if (chatbotWindow.classList.contains('active') && chatbotBadge) {
            chatbotBadge.style.display = 'none';
        }
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });

    chatbotSend.addEventListener('click', sendMessage);

    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Botones de acción rápida
    const quickActionButtons = document.querySelectorAll('.quick-action-btn');
    quickActionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            let message = '';
            
            switch(action) {
                case 'emergencia':
                    message = 'emergencia';
                    break;
                case 'horario':
                    message = 'horario';
                    break;
                case 'servicios':
                    message = 'servicios';
                    break;
            }
            
            if (message) {
                chatbotInput.value = message;
                sendMessage();
            }
        });
    });

    // Mostrar badge después de 3 segundos si el chat está cerrado
    setTimeout(() => {
        if (!chatbotWindow.classList.contains('active') && chatbotBadge) {
            chatbotBadge.style.display = 'flex';
        }
    }, 3000);
});
