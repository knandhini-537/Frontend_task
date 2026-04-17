document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('current-year').textContent = new Date().getFullYear();
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('.material-icons-outlined');
            if (mobileMenu.classList.contains('active')) {
                icon.textContent = 'close';
            } else {
                icon.textContent = 'menu';
            }
        });
    }


    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuToggle.querySelector('.material-icons-outlined').textContent = 'menu';
        });
    });
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
    const toggleBtns = document.querySelectorAll('.toggle-password');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling.previousElementSibling;
            const icon = btn.querySelector('.material-icons-outlined');
            if (input.type === 'password') {
                input.type = 'text';
                icon.textContent = 'visibility_off';
            } else {
                input.type = 'password';
                icon.textContent = 'visibility';
            }
        });
    });
    const passwordInput = document.getElementById('reg-password');
    const strengthBar = document.getElementById('strength-bar');
    const strengthText = document.getElementById('strength-text');

    if (passwordInput && strengthBar) {
        passwordInput.addEventListener('input', (e) => {
            const val = e.target.value;
            let strength = 0;
            if (val.length > 5) strength += 1;
            if (val.length > 8) strength += 1;
            if (/[A-Z]/.test(val)) strength += 1;
            if (/[0-9]/.test(val)) strength += 1;

            if (strength === 0) {
                strengthBar.style.width = '0%';
                strengthText.textContent = 'Use 8+ characters';
            } else if (strength <= 2) {
                strengthBar.style.width = '33%';
                strengthBar.style.backgroundColor = '#EF4444';
                strengthText.textContent = 'Weak';
            } else if (strength === 3) {
                strengthBar.style.width = '66%';
                strengthBar.style.backgroundColor = '#F59E0B';
                strengthText.textContent = 'Medium';
            } else {
                strengthBar.style.width = '100%';
                strengthBar.style.backgroundColor = '#10B981';
                strengthText.textContent = 'Strong';
            }
        });
    }
    /* Auth Form Simulations */
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = loginForm.querySelector('.loading-btn');
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            btn.classList.add('loading');
            
            setTimeout(() => {
                btn.classList.remove('loading');
                if (email === 'admin@taxsafar.com' && password === 'Admin123') {
                    showToast('Login successful! Redirecting...', 'success');
                    setTimeout(() => window.location.href = 'index.html', 1500);
                } else {
                    showToast('Wrong credentials! Try admin@taxsafar.com / Admin123', 'error');
                }
            }, 1200);
        });
    }

    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = registerForm.querySelector('.loading-btn');
            btn.classList.add('loading');
            
            setTimeout(() => {
                btn.classList.remove('loading');
                showToast('Registered successfully!', 'success');
                setTimeout(() => window.location.href = 'login.html', 1500);
            }, 1200);
        });
    }
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');
    const fileList = document.getElementById('file-list');
    const submitBtn = document.getElementById('submit-documents-btn');

    if (dropzone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, () => dropzone.classList.add('dragover'), false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, () => dropzone.classList.remove('dragover'), false);
        });

        dropzone.addEventListener('drop', (e) => {
            let dt = e.dataTransfer;
            let files = dt.files;
            handleFiles(files);
        });

        if (fileInput) {
            fileInput.addEventListener('change', function () {
                handleFiles(this.files);
            });
        }

        function handleFiles(files) {
            files = [...files];
            files.forEach(uploadFile);
            if (fileList.children.length >= 0) {
                submitBtn.removeAttribute('disabled');
            }
        }

        function uploadFile(file) {
            const li = document.createElement('div');
            li.className = 'file-item reveal active';

            const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);

            li.innerHTML = `
                <div class="file-item-icon">
                    <span class="material-icons-outlined">insert_drive_file</span>
                </div>
                <div class="file-item-details">
                    <div class="file-item-name">${file.name}</div>
                    <div class="file-item-meta">
                        <span>${sizeInMB} MB</span>
                        <span class="status-text">Uploading...</span>
                    </div>
                    <div class="file-progress-bar">
                        <div class="file-progress"></div>
                    </div>
                </div>
                <button class="file-item-remove"><span class="material-icons-outlined">close</span></button>
            `;

            fileList.appendChild(li);

            const removeBtn = li.querySelector('.file-item-remove');
            removeBtn.addEventListener('click', () => {
                li.remove();
                if (fileList.children.length === 0) {
                    submitBtn.setAttribute('disabled', 'true');
                }
            });

            const progressBar = li.querySelector('.file-progress');
            const statusText = li.querySelector('.status-text');
            let progress = 0;

            const interval = setInterval(() => {
                progress += Math.random() * 30;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    statusText.textContent = 'Complete';
                    statusText.style.color = 'var(--accent-green)';
                }
                progressBar.style.width = progress + '%';
            }, 300);
        }

        const serviceForm = document.getElementById('service-request-form');
        if (serviceForm) {
            serviceForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<span class="material-icons-outlined" style="animation: spin 1s linear infinite;">autorenew</span> Processing...';
                submitBtn.setAttribute('disabled', 'true');

                setTimeout(() => {
                    submitBtn.innerHTML = '<span class="material-icons-outlined">check_circle</span> Request Submitted';
                    submitBtn.style.backgroundColor = 'var(--accent-green)';
                    submitBtn.style.color = '#fff';
                    if (typeof showToast !== 'undefined') {
                        showToast('Service request submitted successfully!', 'success');
                    }
                    setTimeout(() => {
                        window.location.href = 'index.html';
                    }, 2000);
                }, 2000);
            });
        }
    }

    /* Toast Notification System */
    window.showToast = function(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const iconName = type === 'success' ? 'check_circle' : 'error';
        toast.innerHTML = `
            <span class="material-icons-outlined toast-icon">${iconName}</span>
            <span class="toast-message">${message}</span>
        `;
        
        container.appendChild(toast);
        
        void toast.offsetWidth; // Reflow
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };
});
