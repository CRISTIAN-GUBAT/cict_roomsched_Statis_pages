// Authentication functionality for static site

const STORAGE_KEY = 'cict_roomsched_user';
const USERS_KEY = 'cict_roomsched_users';
const ROOMS_KEY = 'cict_roomsched_rooms';
const RESERVATIONS_KEY = 'cict_roomsched_reservations';

// Role-based dashboard mapping
const ROLE_DASHBOARDS = {
    'administrator': 'admin-dashboard.html',
    'instructor': 'instructor-dashboard.html',
    'student': 'student-dashboard.html'
};

// Initialize demo users if none exist
function initializeDemoUsers() {
    if (!localStorage.getItem(USERS_KEY)) {
        const demoUsers = [
            {
                id: '1',
                name: 'Administrator',
                email: 'admin@cict.edu.ph',
                password: 'password',
                role: 'administrator',
                student_id: '',
                course: '',
                year: '',
                block: '',
                department: 'CICT',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                name: 'John Instructor',
                email: 'instructor@cict.edu.ph',
                password: 'password',
                role: 'instructor',
                student_id: '',
                course: '',
                year: '',
                block: '',
                department: 'CICT',
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                name: 'Jane Student',
                email: 'student@student.cict.edu.ph',
                password: 'password',
                role: 'student',
                student_id: '2025-1',
                course: 'BS in Information Technology',
                year: '2',
                block: '3',
                department: 'BS in Information Technology',
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
    }
}

// Get all users
function getAllUsers() {
    initializeDemoUsers();
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
}

// Save all users
function saveAllUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Get current user
function getCurrentUser() {
    const user = localStorage.getItem(STORAGE_KEY);
    return user ? JSON.parse(user) : null;
}

// Set current user
function setCurrentUser(user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

// Clear current user
function clearCurrentUser() {
    localStorage.removeItem(STORAGE_KEY);
}

// Check if user is authenticated
function isAuthenticated() {
    return !!getCurrentUser();
}

// Get dashboard URL based on user role
function getDashboardUrl(user) {
    if (!user || !user.role) {
        return 'login.html'; // Fallback to login if no role
    }
    
    const dashboard = ROLE_DASHBOARDS[user.role];
    if (!dashboard) {
        console.error(`No dashboard configured for role: ${user.role}`);
        return 'login.html';
    }
    
    return dashboard;
}

// Redirect to appropriate dashboard based on user role
function redirectToDashboard(user) {
    const dashboardUrl = getDashboardUrl(user);
    console.log(`Redirecting ${user.role} to: ${dashboardUrl}`);
    window.location.href = dashboardUrl;
}

// Validate email domain
function validateEmailDomain(email, role) {
    if (!email.includes('@')) return false;
    
    const domain = email.split('@')[1];
    
    if (role === 'student') {
        return domain === 'student.cict.edu.ph';
    } else if (role === 'instructor' || role === 'administrator') {
        return domain === 'cict.edu.ph';
    }
    
    return false;
}

// Login function
function login(email, password) {
    initializeDemoUsers();
    
    const users = getAllUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        throw new Error('Invalid email or password');
    }
    
    if (!validateEmailDomain(email, user.role)) {
        throw new Error(`Invalid email domain for ${user.role} role`);
    }
    
    // Don't store password in session
    const { password: _, ...userWithoutPassword } = user;
    setCurrentUser(userWithoutPassword);
    
    return userWithoutPassword;
}

// Register function
function register(userData) {
    initializeDemoUsers();
    
    const users = getAllUsers();
    
    // Check if email already exists
    if (users.some(u => u.email === userData.email)) {
        throw new Error('This email address is already registered');
    }
    
    // Validate email domain
    if (!validateEmailDomain(userData.email, userData.role)) {
        throw new Error(`Invalid email domain for ${userData.role} role`);
    }
    
    // Validate password
    if (userData.password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
    }
    
    if (userData.password !== userData.password_confirmation) {
        throw new Error('Passwords do not match');
    }
    
    // Validate student fields if role is student
    if (userData.role === 'student') {
        if (!userData.student_id) {
            throw new Error('Student ID is required');
        }
        if (!userData.course) {
            throw new Error('Course selection is required');
        }
        if (!userData.year) {
            throw new Error('Year level is required');
        }
        if (!userData.block) {
            throw new Error('Block selection is required');
        }
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // In real app, this should be hashed
        role: userData.role,
        student_id: userData.role === 'student' ? userData.student_id : '',
        course: userData.role === 'student' ? userData.course : '',
        year: userData.role === 'student' ? userData.year : '',
        block: userData.role === 'student' ? userData.block : '',
        department: userData.role === 'student' ? userData.course : 'CICT',
        createdAt: new Date().toISOString()
    };
    
    // Add to users list
    users.push(newUser);
    saveAllUsers(users);
    
    // Set as current user
    const { password: _, ...userWithoutPassword } = newUser;
    setCurrentUser(userWithoutPassword);
    
    return userWithoutPassword;
}

// Logout function
function logout() {
    clearCurrentUser();
    window.location.href = 'login.html';
}

// Toast notification functions
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toast-icon');
    const toastMessage = document.getElementById('toast-message');
    
    if (!toast || !toastIcon || !toastMessage) return;
    
    // Set icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toastIcon.textContent = icons[type] || icons.success;
    toastMessage.textContent = message;
    
    // Set background color
    toast.className = 'toast ' + type;
    toast.classList.remove('hidden');
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        closeToast();
    }, 4000);
}

function closeToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.classList.add('hidden');
    }
}

// Form handling functions
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const eyeIcon = document.getElementById(fieldId + '-eye');
    
    if (field.type === 'password') {
        field.type = 'text';
        eyeIcon.className = 'fas fa-eye-slash h-5 w-5';
    } else {
        field.type = 'password';
        eyeIcon.className = 'fas fa-eye h-5 w-5';
    }
}

function autoFillCredentials(email, password, role) {
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');
    
    if (emailField) emailField.value = email;
    if (passwordField) passwordField.value = password;
    
    showToast(`${role} credentials auto-filled!`, 'info');
}

// Initialize demo rooms and reservations
function initializeDemoData() {
    // Initialize demo users first
    initializeDemoUsers();
    
    // Demo rooms
    if (!localStorage.getItem(ROOMS_KEY)) {
        const demoRooms = [
            {
                id: '1',
                room_number: 'ICT RM-07',
                building: 'ICT Building',
                capacity: 40,
                type: 'classroom',
                equipment: 'Projector, Whiteboard, Aircon',
                is_available: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                room_number: 'ICT RM-08',
                building: 'ICT Building',
                capacity: 35,
                type: 'classroom',
                equipment: 'Projector, Whiteboard, Aircon',
                is_available: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                room_number: 'ICT RM-09',
                building: 'ICT Building',
                capacity: 40,
                type: 'classroom',
                equipment: 'Smart Board, Aircon',
                is_available: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '4',
                room_number: 'CCB RM-01',
                building: 'Computer Center Building',
                capacity: 45,
                type: 'classroom',
                equipment: 'Projector, Whiteboard, Aircon',
                is_available: false,
                createdAt: new Date().toISOString()
            },
            {
                id: '5',
                room_number: 'CCB LAB-01',
                building: 'Computer Center Building',
                capacity: 25,
                type: 'lab',
                equipment: '25 Computers, Projector, Aircon',
                is_available: true,
                createdAt: new Date().toISOString()
            },
            {
                id: '6',
                room_number: 'CCB CONF-01',
                building: 'Computer Center Building',
                capacity: 15,
                type: 'conference',
                equipment: 'Conference Table, Projector, Whiteboard',
                is_available: true,
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem(ROOMS_KEY, JSON.stringify(demoRooms));
    }

    // Demo reservations
    if (!localStorage.getItem(RESERVATIONS_KEY)) {
        const demoReservations = [
            {
                id: '1',
                room_id: '1',
                user_id: '2',
                date: '2024-12-20',
                start_time: '14:00',
                end_time: '15:30',
                purpose: 'BSIT 3-3 Final Exam',
                status: 'approved',
                course: 'BS in Information Technology',
                year: '3',
                block: '3',
                notes: '',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                room_id: '2',
                user_id: '2',
                date: '2024-12-21',
                start_time: '10:00',
                end_time: '12:00',
                purpose: 'BSIT 3-3 Project Consultation',
                status: 'approved',
                course: 'BS in Information Technology',
                year: '3',
                block: '3',
                notes: '',
                createdAt: new Date().toISOString()
            },
            {
                id: '3',
                room_id: '3',
                user_id: '2',
                date: '2024-12-22',
                start_time: '09:00',
                end_time: '11:00',
                purpose: 'BSCS 2-2 Programming Lab',
                status: 'approved',
                course: 'BS in Computer Science',
                year: '2',
                block: '2',
                notes: '',
                createdAt: new Date().toISOString()
            },
            {
                id: '4',
                room_id: '1',
                user_id: '4',
                date: '2024-12-23',
                start_time: '13:00',
                end_time: '15:00',
                purpose: 'Faculty Meeting',
                status: 'pending',
                course: '',
                year: '',
                block: '',
                notes: ' ',
                createdAt: new Date().toISOString()
            }
           
        ];
        localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(demoReservations));
    }
}

// Get all rooms
function getAllRooms() {
    initializeDemoData();
    const rooms = localStorage.getItem(ROOMS_KEY);
    return rooms ? JSON.parse(rooms) : [];
}

// Get all reservations
function getAllReservations() {
    initializeDemoData();
    const reservations = localStorage.getItem(RESERVATIONS_KEY);
    return reservations ? JSON.parse(reservations) : [];
}

// Save all rooms
function saveAllRooms(rooms) {
    localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms));
}

// Save all reservations
function saveAllReservations(reservations) {
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
}

// Login form handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const rememberMe = document.getElementById('remember-me')?.checked;
            const loginButton = document.getElementById('login-button');
            const errorDiv = document.getElementById('error-message');
            const errorText = document.getElementById('error-text');
            
            // Show loading state
            const originalContent = loginButton.innerHTML;
            loginButton.innerHTML = `
                <div class="flex items-center justify-center space-x-3">
                    <div class="spinner"></div>
                    <span class="text-lg">Signing in...</span>
                </div>
            `;
            loginButton.disabled = true;
            
            if (errorDiv) errorDiv.classList.add('hidden');
            
            try {
                const user = login(email, password);
                
                // Handle Remember Me
                if (rememberMe) {
                    localStorage.setItem('rememberedEmail', email);
                    localStorage.setItem('rememberedPassword', password);
                } else {
                    localStorage.removeItem('rememberedEmail');
                    localStorage.removeItem('rememberedPassword');
                }
                
                showToast(`Login successful! Redirecting to ${user.role} dashboard...`, 'success');
                
                // Redirect based on role with a slight delay
                setTimeout(() => {
                    redirectToDashboard(user);
                }, 1000);
                
            } catch (error) {
                if (errorDiv && errorText) {
                    errorText.textContent = error.message;
                    errorDiv.classList.remove('hidden');
                }
                showToast(error.message, 'error');
            } finally {
                // Restore button state
                loginButton.innerHTML = originalContent;
                loginButton.disabled = false;
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                password: document.getElementById('password').value,
                password_confirmation: document.getElementById('password_confirmation').value,
                role: document.getElementById('role').value,
                student_id: document.getElementById('student_id')?.value || '',
                course: document.getElementById('course')?.value || '',
                year: document.getElementById('year')?.value || '',
                block: document.getElementById('block')?.value || ''
            };
            
            const registerButton = document.getElementById('register-button');
            const errorDiv = document.getElementById('error-message');
            const errorText = document.getElementById('error-text');
            
            // Show loading state
            const originalContent = registerButton.innerHTML;
            registerButton.innerHTML = `
                <div class="flex items-center justify-center space-x-3">
                    <div class="spinner"></div>
                    <span class="text-lg">Creating Account...</span>
                </div>
            `;
            registerButton.disabled = true;
            
            if (errorDiv) errorDiv.classList.add('hidden');
            
            try {
                const user = register(formData);
                
                showToast(`Account created successfully! Redirecting to ${user.role} dashboard...`, 'success');
                
                // Redirect to appropriate dashboard
                setTimeout(() => {
                    redirectToDashboard(user);
                }, 1500);
                
            } catch (error) {
                if (errorDiv && errorText) {
                    errorText.textContent = error.message;
                    errorDiv.classList.remove('hidden');
                }
                showToast(error.message, 'error');
            } finally {
                // Restore button state
                registerButton.innerHTML = originalContent;
                registerButton.disabled = false;
            }
        });
        
        // Show/hide student fields based on role selection
        const roleSelect = document.getElementById('role');
        const studentFields = document.getElementById('student-fields');
        
        if (roleSelect && studentFields) {
            roleSelect.addEventListener('change', function() {
                if (this.value === 'student') {
                    studentFields.classList.remove('hidden');
                } else {
                    studentFields.classList.add('hidden');
                }
            });
            
            // Initialize visibility
            if (roleSelect.value === 'student') {
                studentFields.classList.remove('hidden');
            } else {
                studentFields.classList.add('hidden');
            }
        }
    }
    
    // Auto-fill demo credentials buttons if they exist
    const demoButtons = document.querySelectorAll('[data-demo-role]');
    demoButtons.forEach(button => {
        button.addEventListener('click', function() {
            const role = this.getAttribute('data-demo-role');
            let email, password;
            
            switch(role) {
                case 'administrator':
                    email = 'admin@cict.edu.ph';
                    password = 'password';
                    break;
                case 'instructor':
                    email = 'instructor@cict.edu.ph';
                    password = 'password';
                    break;
                case 'student':
                    email = 'student@student.cict.edu.ph';
                    password = 'password';
                    break;
            }
            
            autoFillCredentials(email, password, role);
        });
    });
    
    // Fill remembered credentials on login page load
    if (loginForm) {
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        const rememberedPassword = localStorage.getItem('rememberedPassword');
        
        if (rememberedEmail && rememberedPassword) {
            const emailField = document.getElementById('email');
            const passwordField = document.getElementById('password');
            const rememberMeCheckbox = document.getElementById('remember-me');
            
            if (emailField) emailField.value = rememberedEmail;
            if (passwordField) passwordField.value = rememberedPassword;
            if (rememberMeCheckbox) rememberMeCheckbox.checked = true;
        }
    }
    
    // Handle logout button if it exists on the page
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logout();
        });
    }
});