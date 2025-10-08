const themeBtn = document.getElementById('themeBtn');
const body = document.body;

themeBtn.addEventListener('click', function() {
    body.classList.toggle('dark');
    
    if (body.classList.contains('dark')) {
        themeBtn.textContent = '☀️ Light Mode';
        showGreeting('Dark mode activated! Easy on the eyes. 🌙');
    } else {
        themeBtn.textContent = '🌙 Dark Mode';
        showGreeting('Light mode activated! Bright and clear. ☀️');
    }
});

function showGreeting(message) {
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alert = document.createElement('div');
    alert.className = 'alert';
    alert.textContent = message;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #667eea;
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideDown 0.3s ease;
    `;
    
    if (body.classList.contains('dark')) {
        alert.style.background = '#bb86fc';
        alert.style.color = '#1a1a2e';
    }
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
        alert.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 2000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translate(-50%, -100%);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }
    
    @keyframes slideUp {
        from {
            transform: translate(-50%, 0);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);