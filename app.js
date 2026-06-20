document.addEventListener('DOMContentLoaded', () => {

    // --- Login Logic ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate authentication delay
            const btn = loginForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'Authenticating...';
            btn.style.opacity = '0.8';
            
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 800);
        });
    }

    // --- Dashboard Navigation Logic ---
    const navButtons = document.querySelectorAll('.nav-btn[data-target]');
    const sections = document.querySelectorAll('.content-section');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and sections
            navButtons.forEach(b => b.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding section
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- Logout Logic ---
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }

    // --- Mood Tracker Logic ---
    const moodBtns = document.querySelectorAll('.mood-btn');
    moodBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            moodBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });

    // --- Stress Slider Logic ---
    const stressSlider = document.getElementById('stressSlider');
    const stressValue = document.getElementById('stressValue');
    
    if (stressSlider && stressValue) {
        stressSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            let label = "Moderate";
            if(val <= 3) label = "Low";
            else if(val >= 8) label = "High";
            
            stressValue.innerText = `${label} (${val})`;
        });
    }

    // --- Save Log Logic ---
    const saveLogBtn = document.getElementById('saveLogBtn');
    if (saveLogBtn) {
        saveLogBtn.addEventListener('click', () => {
            const originalText = saveLogBtn.innerText;
            saveLogBtn.innerText = 'Saved Successfully! ✓';
            saveLogBtn.style.background = 'var(--success)';
            
            setTimeout(() => {
                saveLogBtn.innerText = originalText;
                saveLogBtn.style.background = 'var(--primary)';
                
                // Reset states
                moodBtns.forEach(b => b.classList.remove('selected'));
                if(stressSlider) stressSlider.value = 5;
                if(stressValue) stressValue.innerText = 'Moderate (5)';
            }, 2000);
        });
    }

    // --- Appointment Form Logic ---
    const appointmentForm = document.getElementById('appointmentForm');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = appointmentForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Booking Confirmed! ✓';
            btn.style.background = 'var(--success)';
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = 'var(--primary)';
                appointmentForm.reset();
            }, 3000);
        });
    }

});
