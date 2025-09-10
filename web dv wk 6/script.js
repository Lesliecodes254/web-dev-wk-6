// ==========================================
// INTERACTIVE WEB PAGES WITH JAVASCRIPT
// Complete demonstration of event handling, interactive elements, and form validation
// ==========================================

// ==========================================
// PART 1: JAVASCRIPT EVENT HANDLING
// Comprehensive event listener demonstrations
// ==========================================

// Global variables for tracking state
let clickCounter = 0;
let currentSlide = 0;
let secretNumber = 0;
let gameAttempts = 0;
const colorPalette = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];

/**
 * Initialize all event listeners when DOM is loaded
 * Demonstrates: DOMContentLoaded event, event listener setup
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Interactive Web Pages Project Loaded!');
    
    // Initialize all components
    initializeEventHandlers();
    initializeInteractiveElements();
    initializeFormValidation();
    initializeThemeToggle();
    initializeGame();
    
    console.log('✅ All event listeners initialized successfully');
});

/**
 * CLICK EVENT HANDLING
 * Demonstrates: click events, event delegation, state management
 */
function initializeEventHandlers() {
    // Simple click event with message display
    const clickButton = document.getElementById('clickButton');
    const clickMessage = document.getElementById('clickMessage');
    
    clickButton.addEventListener('click', function(event) {
        const messages = [
            '👋 Hello there!',
            '🎉 Great job clicking!',
            '⭐ You\'re awesome!',
            '🚀 Keep it up!',
            '💫 Fantastic!',
            '🔥 On fire!',
            '⚡ Lightning fast!'
        ];
        
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        clickMessage.textContent = randomMessage;
        clickMessage.className = 'message-display success fade-in';
        
        // Add bounce animation to button
        event.target.classList.add('bounce');
        setTimeout(() => event.target.classList.remove('bounce'), 600);
        
        console.log('Click button triggered:', randomMessage);
    });
    
    // Counter button with state management
    const counterButton = document.getElementById('counterButton');
    const counterValue = document.getElementById('counterValue');
    
    counterButton.addEventListener('click', function() {
        clickCounter++;
        counterValue.textContent = clickCounter;
        
        // Change button color based on count
        if (clickCounter % 10 === 0) {
            this.style.background = 'linear-gradient(45deg, #4caf50, #8bc34a)';
            clickMessage.textContent = `🎊 Milestone reached: ${clickCounter} clicks!`;
            clickMessage.className = 'message-display success';
            this.classList.add('bounce');
            setTimeout(() => {
                this.style.background = '';
                this.classList.remove('bounce');
            }, 1000);
        }
        
        console.log('Counter updated:', clickCounter);
    });
    
    // Color changing button
    const colorButton = document.getElementById('colorButton');
    
    colorButton.addEventListener('click', function() {
        const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        const randomColor2 = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        
        this.style.background = `linear-gradient(45deg, ${randomColor}, ${randomColor2})`;
        this.style.transform = 'scale(1.1)';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        clickMessage.textContent = `🎨 New colors: ${randomColor} & ${randomColor2}`;
        clickMessage.className = 'message-display';
        
        console.log('Color changed to:', randomColor, randomColor2);
    });
}

/**
 * MOUSE EVENT HANDLING
 * Demonstrates: mouseover, mouseout, mousemove, mousedown, mouseup events
 */
document.addEventListener('DOMContentLoaded', function() {
    const mouseArea = document.getElementById('mouseArea');
    const mousePosition = document.getElementById('mousePosition');
    
    // Mouse enter event
    mouseArea.addEventListener('mouseenter', function() {
        this.style.borderColor = 'var(--primary-color)';
        this.innerHTML = '<p>🎯 Mouse entered! Move around and click!</p>' + 
                        '<div class="mouse-tracker"><span id="mousePosition">Mouse: (0, 0)</span></div>';
        console.log('Mouse entered demo area');
    });
    
    // Mouse leave event
    mouseArea.addEventListener('mouseleave', function() {
        this.style.borderColor = 'var(--border-color)';
        this.innerHTML = '<p>Hover over me, move your mouse, and click!</p>' + 
                        '<div class="mouse-tracker"><span id="mousePosition">Mouse: (0, 0)</span></div>';
        console.log('Mouse left demo area');
    });
    
    // Mouse move event with position tracking
    mouseArea.addEventListener('mousemove', function(event) {
        const rect = this.getBoundingClientRect();
        const x = Math.round(event.clientX - rect.left);
        const y = Math.round(event.clientY - rect.top);
        
        const positionSpan = this.querySelector('#mousePosition');
        if (positionSpan) {
            positionSpan.textContent = `Mouse: (${x}, ${y})`;
        }
    });
    
    // Mouse down and up events
    mouseArea.addEventListener('mousedown', function() {
        this.style.background = 'linear-gradient(45deg, rgba(255, 107, 107, 0.2), rgba(255, 167, 38, 0.2))';
        console.log('Mouse down in demo area');
    });
    
    mouseArea.addEventListener('mouseup', function() {
        this.style.background = '';
        console.log('Mouse up in demo area');
    });
});

/**
 * KEYBOARD EVENT HANDLING
 * Demonstrates: keydown, keyup, input events, real-time text processing
 */
document.addEventListener('DOMContentLoaded', function() {
    const keyboardInput = document.getElementById('keyboardInput');
    const keyPressed = document.getElementById('keyPressed');
    const charCount = document.getElementById('charCount');
    const wordCount = document.getElementById('wordCount');
    
    // Keydown event for capturing key presses
    keyboardInput.addEventListener('keydown', function(event) {
        keyPressed.textContent = event.key;
        
        // Special key handling
        if (event.key === 'Enter') {
            event.preventDefault();
            this.value += '\n';
        }
        
        // Detect key combinations
        if (event.ctrlKey && event.key === 'a') {
            console.log('Ctrl+A detected - Select All');
        }
        
        console.log('Key pressed:', event.key, 'Code:', event.code);
    });
    
    // Input event for real-time text analysis
    keyboardInput.addEventListener('input', function() {
        const text = this.value;
        const characters = text.length;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        
        charCount.textContent = characters;
        wordCount.textContent = words;
        
        // Change input border color based on length
        if (characters > 100) {
            this.style.borderColor = 'var(--warning-color)';
        } else if (characters > 50) {
            this.style.borderColor = 'var(--success-color)';
        } else {
            this.style.borderColor = 'var(--border-color)';
        }
        
        console.log('Text stats - Characters:', characters, 'Words:', words);
    });
    
    // Focus and blur events
    keyboardInput.addEventListener('focus', function() {
        this.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.2)';
        console.log('Keyboard input focused');
    });
    
    keyboardInput.addEventListener('blur', function() {
        this.style.boxShadow = '';
        console.log('Keyboard input blurred');
    });
});

// ==========================================
// PART 2: INTERACTIVE ELEMENTS
// Building engaging UI components with JavaScript
// ==========================================

/**
 * Initialize all interactive elements
 * Demonstrates: modular component initialization
 */
function initializeInteractiveElements() {
    initializeTabbedInterface();
    initializeCollapsibleFAQ();
    initializeImageSlider();
    console.log('✅ All interactive elements initialized');
}

/**
 * INTERACTIVE ELEMENT 1: Tabbed Interface
 * Demonstrates: event delegation, class manipulation, content switching
 */
function initializeTabbedInterface() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    // Add click event listeners to all tab buttons
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
            
            console.log('Tab switched to:', targetTab);
        });
    });
    
    // Keyboard navigation for tabs
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey && event.key >= '1' && event.key <= '3') {
            event.preventDefault();
            const tabIndex = parseInt(event.key) - 1;
            const targetButton = tabButtons[tabIndex];
            if (targetButton) {
                targetButton.click();
                console.log('Tab switched via keyboard shortcut:', tabIndex + 1);
            }
        }
    });
}

/**
 * INTERACTIVE ELEMENT 2: Collapsible FAQ
 * Demonstrates: toggle functionality, dynamic content, smooth animations
 */
function initializeCollapsibleFAQ() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const targetFaq = this.getAttribute('data-faq');
            const answer = document.getElementById(targetFaq);
            const icon = this.querySelector('.faq-icon');
            
            // Toggle active states
            const isActive = this.classList.contains('active');
            
            // Close all other FAQs
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.querySelector('.faq-icon').textContent = '+';
            });
            document.querySelectorAll('.faq-answer').forEach(a => {
                a.classList.remove('active');
            });
            
            // Toggle current FAQ
            if (!isActive) {
                this.classList.add('active');
                answer.classList.add('active');
                icon.textContent = '−';
                console.log('FAQ opened:', targetFaq);
            } else {
                console.log('FAQ closed:', targetFaq);
            }
        });
    });
}

/**
 * INTERACTIVE ELEMENT 3: Image Slider
 * Demonstrates: array manipulation, timing functions, user controls
 */
function initializeImageSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const totalSlides = slides.length;
    
    // Function to show specific slide
    function showSlide(index) {
        // Remove active class from all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Add active class to current slide and dot
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        
        currentSlide = index;
        console.log('Slider moved to slide:', index + 1);
    }
    
    // Next button functionality
    nextBtn.addEventListener('click', function() {
        const nextIndex = (currentSlide + 1) % totalSlides;
        showSlide(nextIndex);
    });
    
    // Previous button functionality
    prevBtn.addEventListener('click', function() {
        const prevIndex = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prevIndex);
    });
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showSlide(index);
        });
    });
    
    // Auto-play functionality
    let autoPlayInterval = setInterval(() => {
        const nextIndex = (currentSlide + 1) % totalSlides;
        showSlide(nextIndex);
    }, 5000);
    
    // Pause auto-play on hover
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(autoPlayInterval);
        console.log('Slider auto-play paused');
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
        autoPlayInterval = setInterval(() => {
            const nextIndex = (currentSlide + 1) % totalSlides;
            showSlide(nextIndex);
        }, 5000);
        console.log('Slider auto-play resumed');
    });
    
    // Keyboard controls for slider
    document.addEventListener('keydown', function(event) {
        if (event.target.closest('.slider-container')) {
            if (event.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (event.key === 'ArrowRight') {
                nextBtn.click();
            }
        }
    });
}

/**
 * THEME TOGGLE FUNCTIONALITY
 * Demonstrates: CSS custom properties, localStorage, theme persistence
 */
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const toggleIcon = themeToggle.querySelector('.toggle-icon');
    
    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    toggleIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Update theme
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        toggleIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        
        // Add animation effect
        this.classList.add('bounce');
        setTimeout(() => this.classList.remove('bounce'), 600);
        
        console.log('Theme switched to:', newTheme);
    });
}

/**
 * MINI GAME: Guess the Number
 * Demonstrates: game logic, random numbers, user feedback, state management
 */
function initializeGame() {
    const guessInput = document.getElementById('guessInput');
    const submitGuess = document.getElementById('submitGuess');
    const gameMessage = document.getElementById('gameMessage');
    const attemptsSpan = document.getElementById('attempts');
    const resetGame = document.getElementById('resetGame');
    
    // Initialize new game
    function startNewGame() {
        secretNumber = Math.floor(Math.random() * 100) + 1;
        gameAttempts = 0;
        attemptsSpan.textContent = '0';
        gameMessage.textContent = 'Make your first guess!';
        gameMessage.className = 'game-message';
        guessInput.value = '';
        guessInput.disabled = false;
        submitGuess.disabled = false;
        
        console.log('New game started. Secret number:', secretNumber);
    }
    
    // Process user guess
    function processGuess() {
        const userGuess = parseInt(guessInput.value);
        
        if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
            gameMessage.textContent = '⚠️ Please enter a number between 1 and 100!';
            gameMessage.className = 'game-message error';
            guessInput.classList.add('shake');
            setTimeout(() => guessInput.classList.remove('shake'), 500);
            return;
        }
        
        gameAttempts++;
        attemptsSpan.textContent = gameAttempts;
        
        if (userGuess === secretNumber) {
            gameMessage.textContent = `🎉 Congratulations! You guessed it in ${gameAttempts} attempt${gameAttempts === 1 ? '' : 's'}!`;
            gameMessage.className = 'game-message success';
            guessInput.disabled = true;
            submitGuess.disabled = true;
            
            // Celebration animation
            gameMessage.classList.add('bounce');
            setTimeout(() => gameMessage.classList.remove('bounce'), 600);
            
        } else if (userGuess < secretNumber) {
            gameMessage.textContent = `📈 Too low! Try a higher number. (Attempt ${gameAttempts})`;
            gameMessage.className = 'game-message';
        } else {
            gameMessage.textContent = `📉 Too high! Try a lower number. (Attempt ${gameAttempts})`;
            gameMessage.className = 'game-message';
        }
        
        // Provide additional hints after several attempts
        if (gameAttempts >= 5 && userGuess !== secretNumber) {
            const difference = Math.abs(userGuess - secretNumber);
            let hint = '';
            
            if (difference <= 5) {
                hint = ' 🔥 You\'re very close!';
            } else if (difference <= 15) {
                hint = ' 🎯 Getting warmer!';
            } else {
                hint = ' ❄️ Still quite far!';
            }
            
            gameMessage.textContent += hint;
        }
        
        guessInput.value = '';
        guessInput.focus();
        
        console.log(`Guess ${gameAttempts}: ${userGuess}, Secret: ${secretNumber}`);
    }
    
    // Event listeners
    submitGuess.addEventListener('click', processGuess);
    
    guessInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            processGuess();
        }
    });
    
    resetGame.addEventListener('click', startNewGame);
    
    // Start initial game
    startNewGame();
}

// ==========================================
// PART 3: FORM VALIDATION WITH JAVASCRIPT
// Comprehensive form validation with real-time feedback
// ==========================================

/**
 * Initialize comprehensive form validation
 * Demonstrates: input validation, regular expressions, real-time feedback
 */
function initializeFormValidation() {
    const form = document.getElementById('registrationForm');
    const formFields = {
        fullName: document.getElementById('fullName'),
        email: document.getElementById('email'),
        phone: document.getElementById('phone'),
        password: document.getElementById('password'),
        confirmPassword: document.getElementById('confirmPassword'),
        birthDate: document.getElementById('birthDate'),
        country: document.getElementById('country'),
        terms: document.getElementById('terms')
    };
    
    // Validation rules and patterns
    const validationRules = {
        fullName: {
            required: true,
            minLength: 2,
            maxLength: 50,
            pattern: /^[a-zA-Z\s\-'\.]+$/,
            message: 'Please enter a valid full name (letters, spaces, hyphens, apostrophes only)'
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: 'Please enter a valid email address'
        },
        phone: {
            required: true,
            pattern: /^[\+]?[1-9][\d]{0,15}$|^\([0-9]{3}\)\s[0-9]{3}-[0-9]{4}$|^[0-9]{3}-[0-9]{3}-[0-9]{4}$/,
            message: 'Please enter a valid phone number'
        },
        password: {
            required: true,
            minLength: 8,
            maxLength: 128,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
            message: 'Password must contain at least 8 characters, including uppercase, lowercase, number, and special character'
        },
        birthDate: {
            required: true,
            message: 'Please enter your date of birth'
        },
        country: {
            required: true,
            message: 'Please select your country'
        },
        terms: {
            required: true,
            message: 'You must agree to the terms and conditions'
        }
    };

    /**
     * Real-time validation for individual fields
     * Demonstrates: input events, validation logic, visual feedback
     */
    Object.keys(formFields).forEach(fieldName => {
        const field = formFields[fieldName];
        if (!field) return;

        // Add real-time validation on input/change
        const eventType = field.type === 'checkbox' ? 'change' : 'input';
        
        field.addEventListener(eventType, function() {
            validateField(fieldName, this.value, this.type === 'checkbox' ? this.checked : null);
        });

        // Add blur validation for more detailed checking
        field.addEventListener('blur', function() {
            validateField(fieldName, this.value, this.type === 'checkbox' ? this.checked : null, true);
        });

        // Special handling for password confirmation
        if (fieldName === 'confirmPassword') {
            field.addEventListener('input', function() {
                validatePasswordMatch();
            });
        }
    });

    /**
     * Validate individual field
     * @param {string} fieldName - Name of the field to validate
     * @param {string} value - Current field value
     * @param {boolean} checked - For checkbox fields
     * @param {boolean} showSuccess - Whether to show success message
     */
    function validateField(fieldName, value, checked = null, showSuccess = false) {
        const field = formFields[fieldName];
        const rules = validationRules[fieldName];
        const errorElement = document.getElementById(`${fieldName}Error`);
        const successElement = document.getElementById(`${fieldName}Success`);
        
        if (!field || !rules) return true;

        let isValid = true;
        let errorMessage = '';

        // Required field validation
        if (rules.required) {
            if (field.type === 'checkbox') {
                if (!checked) {
                    isValid = false;
                    errorMessage = rules.message;
                }
            } else if (!value.trim()) {
                isValid = false;
                errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
            }
        }

        // Length validation
        if (isValid && value.trim() && rules.minLength) {
            if (value.trim().length < rules.minLength) {
                isValid = false;
                errorMessage = `Minimum ${rules.minLength} characters required`;
            }
        }

        if (isValid && value.trim() && rules.maxLength) {
            if (value.trim().length > rules.maxLength) {
                isValid = false;
                errorMessage = `Maximum ${rules.maxLength} characters allowed`;
            }
        }

        // Pattern validation
        if (isValid && value.trim() && rules.pattern) {
            if (!rules.pattern.test(value.trim())) {
                isValid = false;
                errorMessage = rules.message;
            }
        }

        // Special validation for birth date
        if (fieldName === 'birthDate' && value) {
            const birthDate = new Date(value);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            
            if (birthDate >= today) {
                isValid = false;
                errorMessage = 'Birth date cannot be in the future';
            } else if (age < 13) {
                isValid = false;
                errorMessage = 'You must be at least 13 years old';
            } else if (age > 120) {
                isValid = false;
                errorMessage = 'Please enter a valid birth date';
            }
        }

        // Update field appearance and messages
        if (isValid) {
            field.classList.remove('invalid');
            field.classList.add('valid');
            
            if (errorElement) {
                errorElement.style.display = 'none';
            }
            
            if (showSuccess && successElement && value.trim()) {
                successElement.textContent = '✓ Looks good!';
                successElement.style.display = 'block';
            }
        } else {
            field.classList.remove('valid');
            field.classList.add('invalid');
            
            if (errorElement) {
                errorElement.textContent = errorMessage;
                errorElement.style.display = 'block';
            }
            
            if (successElement) {
                successElement.style.display = 'none';
            }
        }

        // Special handling for password strength
        if (fieldName === 'password' && value.trim()) {
            updatePasswordStrength(value);
        }

        console.log(`Field validation - ${fieldName}:`, isValid ? 'VALID' : 'INVALID', errorMessage || '');
        return isValid;
    }

    /**
     * Password strength indicator
     * Demonstrates: complex validation logic, visual feedback
     */
    function updatePasswordStrength(password) {
        const strengthElement = document.getElementById('passwordStrength');
        if (!strengthElement) return;

        let strength = 0;
        let feedback = [];

        // Check various criteria
        if (password.length >= 8) strength += 1;
        else feedback.push('at least 8 characters');

        if (/[a-z]/.test(password)) strength += 1;
        else feedback.push('lowercase letter');

        if (/[A-Z]/.test(password)) strength += 1;
        else feedback.push('uppercase letter');

        if (/\d/.test(password)) strength += 1;
        else feedback.push('number');

        if (/[@$!%*?&]/.test(password)) strength += 1;
        else feedback.push('special character');

        // Update display
        strengthElement.style.display = 'block';
        
        if (strength < 3) {
            strengthElement.className = 'password-strength weak';
            strengthElement.textContent = `Weak password. Add: ${feedback.join(', ')}`;
        } else if (strength < 5) {
            strengthElement.className = 'password-strength medium';
            strengthElement.textContent = `Medium strength. Add: ${feedback.join(', ')}`;
        } else {
            strengthElement.className = 'password-strength strong';
            strengthElement.textContent = '✓ Strong password!';
        }
    }

    /**
     * Password confirmation validation
     * Demonstrates: field comparison, dynamic validation
     */
    function validatePasswordMatch() {
        const password = formFields.password.value;
        const confirmPassword = formFields.confirmPassword.value;
        const errorElement = document.getElementById('confirmPasswordError');
        const successElement = document.getElementById('confirmPasswordSuccess');

        if (confirmPassword.trim()) {
            if (password === confirmPassword) {
                formFields.confirmPassword.classList.remove('invalid');
                formFields.confirmPassword.classList.add('valid');
                
                if (errorElement) errorElement.style.display = 'none';
                if (successElement) {
                    successElement.textContent = '✓ Passwords match!';
                    successElement.style.display = 'block';
                }
            } else {
                formFields.confirmPassword.classList.remove('valid');
                formFields.confirmPassword.classList.add('invalid');
                
                if (errorElement) {
                    errorElement.textContent = 'Passwords do not match';
                    errorElement.style.display = 'block';
                }
                if (successElement) successElement.style.display = 'none';
            }
        }
    }

    /**
     * Form submission handling with comprehensive validation
     * Demonstrates: form validation, preventDefault, success/error handling
     */
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const formStatus = document.getElementById('formStatus');
        let isFormValid = true;
        let firstInvalidField = null;

        // Validate all fields
        Object.keys(formFields).forEach(fieldName => {
            const field = formFields[fieldName];
            const value = field.type === 'checkbox' ? field.checked : field.value;
            const isFieldValid = validateField(fieldName, field.value, field.checked, true);
            
            if (!isFieldValid) {
                isFormValid = false;
                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        });

        // Check password confirmation
        if (formFields.password.value !== formFields.confirmPassword.value) {
            isFormValid = false;
            validatePasswordMatch();
        }

        if (isFormValid) {
            // Simulate form submission
            formStatus.className = 'form-status success';
            formStatus.textContent = '🎉 Registration successful! Welcome aboard!';
            formStatus.style.display = 'block';
            
            // Add celebration animation
            formStatus.classList.add('bounce');
            setTimeout(() => formStatus.classList.remove('bounce'), 600);
            
            console.log('✅ Form submitted successfully!');
            console.log('Form data:', new FormData(form));
            
            // Reset form after success (optional)
            setTimeout(() => {
                if (confirm('Registration complete! Would you like to clear the form?')) {
                    form.reset();
                    // Clear validation classes
                    Object.values(formFields).forEach(field => {
                        field.classList.remove('valid', 'invalid');
                    });
                    // Hide all messages
                    document.querySelectorAll('.error-message, .success-message, .password-strength').forEach(el => {
                        el.style.display = 'none';
                    });
                    formStatus.style.display = 'none';
                }
            }, 3000);
            
        } else {
            formStatus.className = 'form-status error';
            formStatus.textContent = '❌ Please fix the errors above and try again.';
            formStatus.style.display = 'block';
            
            // Focus on first invalid field
            if (firstInvalidField) {
                firstInvalidField.focus();
                firstInvalidField.classList.add('shake');
                setTimeout(() => firstInvalidField.classList.remove('shake'), 500);
            }
            
            console.log('❌ Form validation failed');
        }
    });

    /**
     * Real-time validation demos
     * Demonstrates: API simulation, asynchronous validation
     */
    initializeRealtimeValidation();
    
    console.log('✅ Form validation initialized');
}

/**
 * Real-time validation demonstrations
 * Demonstrates: setTimeout for async simulation, debouncing
 */
function initializeRealtimeValidation() {
    const usernameInput = document.getElementById('usernameCheck');
    const emailInput = document.getElementById('emailCheck');
    const usernameStatus = document.getElementById('usernameStatus');
    const emailStatus = document.getElementById('emailStatus');
    
    let usernameTimeout;
    let emailTimeout;
    
    // Simulated taken usernames
    const takenUsernames = ['admin', 'user', 'test', 'demo', 'john', 'jane', 'example'];
    
    // Username availability checker
    usernameInput.addEventListener('input', function() {
        clearTimeout(usernameTimeout);
        const username = this.value.trim();
        
        if (username.length < 3) {
            usernameStatus.textContent = '';
            usernameStatus.className = 'validation-status';
            return;
        }
        
        usernameStatus.textContent = '⏳ Checking availability...';
        usernameStatus.className = 'validation-status checking';
        
        // Simulate API call with setTimeout
        usernameTimeout = setTimeout(() => {
            if (takenUsernames.includes(username.toLowerCase())) {
                usernameStatus.textContent = '❌ Username is already taken';
                usernameStatus.className = 'validation-status invalid';
            } else if (username.length < 3) {
                usernameStatus.textContent = '❌ Username must be at least 3 characters';
                usernameStatus.className = 'validation-status invalid';
            } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
                usernameStatus.textContent = '❌ Username can only contain letters, numbers, and underscores';
                usernameStatus.className = 'validation-status invalid';
            } else {
                usernameStatus.textContent = '✅ Username is available!';
                usernameStatus.className = 'validation-status valid';
            }
        }, 800);
    });
    
    // Email format checker
    emailInput.addEventListener('input', function() {
        clearTimeout(emailTimeout);
        const email = this.value.trim();
        
        if (!email) {
            emailStatus.textContent = '';
            emailStatus.className = 'validation-status';
            return;
        }
        
        emailStatus.textContent = '⏳ Validating email format...';
        emailStatus.className = 'validation-status checking';
        
        // Simulate validation delay
        emailTimeout = setTimeout(() => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailRegex.test(email)) {
                // Check for common domains
                const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
                const domain = email.split('@')[1];
                
                if (commonDomains.includes(domain)) {
                    emailStatus.textContent = '✅ Valid email format';
                } else {
                    emailStatus.textContent = '✅ Valid format (verify domain exists)';
                }
                emailStatus.className = 'validation-status valid';
            } else {
                emailStatus.textContent = '❌ Invalid email format';
                emailStatus.className = 'validation-status invalid';
            }
        }, 500);
    });
}

// ==========================================
// MODAL FUNCTIONALITY
// Terms and conditions modal handling
// ==========================================

/**
 * Show terms and conditions modal
 * Demonstrates: modal handling, event prevention
 */
function showTerms(event) {
    event.preventDefault();
    const modal = document.getElementById('termsModal');
    modal.style.display = 'block';
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeTerms();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeTerms();
        }
    });
    
    console.log('Terms modal opened');
}

/**
 * Close terms modal
 * Demonstrates: modal cleanup, event removal
 */
function closeTerms() {
    const modal = document.getElementById('termsModal');
    modal.style.display = 'none';
    
    // Restore background scrolling
    document.body.style.overflow = '';
    
    console.log('Terms modal closed');
}

// ==========================================
// UTILITY FUNCTIONS
// Helper functions for various operations
// ==========================================

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @param {boolean} immediate - Execute immediately
 */
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func.apply(this, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(this, args);
    };
}

/**
 * Format phone number as user types
 * Demonstrates: input formatting, regex replacement
 */
function formatPhoneNumber(value) {
    // Remove all non-digits
    const numbers = value.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX
    if (numbers.length <= 3) {
        return numbers;
    } else if (numbers.length <= 6) {
        return `(${numbers.slice(0, 3)}) ${numbers.slice(3)}`;
    } else {
        return `(${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`;
    }
}

/**
 * Add phone formatting to phone input
 */
document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            const formatted = formatPhoneNumber(this.value);
            const cursorPosition = this.selectionStart;
            this.value = formatted;
            
            // Maintain cursor position
            if (cursorPosition < formatted.length) {
                this.setSelectionRange(cursorPosition, cursorPosition);
            }
        });
    }
});

/**
 * Console welcome message with project info
 */
console.log(`
🧠 Interactive Web Pages with JavaScript - Project Loaded!

This project demonstrates:
✅ Event Handling (click, mouse, keyboard events)
✅ Interactive Elements (tabs, FAQ, slider, games)
✅ Form Validation (real-time, comprehensive validation)
✅ Theme Toggle (dark/light mode)
✅ Modal Handling (terms and conditions)
✅ Accessibility Features (keyboard navigation)

Try these keyboard shortcuts:
• Ctrl+1, Ctrl+2, Ctrl+3: Switch tabs
• Arrow keys: Navigate slider (when focused)
• Escape: Close modals
• Enter: Submit forms/guesses

Open DevTools to see detailed console output!
`);

// Global error handling for better debugging
window.addEventListener('error', function(event) {
    console.error('JavaScript Error:', event.error);
    console.error('Location:', event.filename, 'Line:', event.lineno);
});

// Performance monitoring
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded and interactive in ${loadTime.toFixed(2)}ms`);
});