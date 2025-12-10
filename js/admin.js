// Static Data - Only instructors can make reservations
const staticData = {
    pendingReservations: [
        {
            id: 1,
            room_number: "301",
            building: "Main Building",
            user_name: "Dr. Sarah Chen",
            user_email: "sarah.chen@cict.edu.ph",
            user_role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null,
            date: "2024-01-15",
            start_time: "09:00",
            end_time: "11:00",
            purpose: "Programming Lecture"
        },
        {
            id: 2,
            room_number: "Lab 4",
            building: "ICT Building",
            user_name: "Prof. Michael Tan",
            user_email: "michael.tan@cict.edu.ph",
            user_role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null,
            date: "2024-01-15",
            start_time: "13:00",
            end_time: "15:00",
            purpose: "Database Systems Class"
        },
        {
            id: 3,
            room_number: "202",
            building: "Science Building",
            user_name: "Jane Smith",
            user_email: "jane.smith@cict.edu.ph",
            user_role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null,
            date: "2024-01-16",
            start_time: "10:00",
            end_time: "12:00",
            purpose: "Faculty Meeting"
        },
        {
            id: 4,
            room_number: "Conference Room A",
            building: "Admin Building",
            user_name: "Maria Garcia",
            user_email: "maria.g@cict.edu.ph",
            user_role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null,
            date: "2024-01-16",
            start_time: "14:00",
            end_time: "16:00",
            purpose: "Research Presentation"
        },
        {
            id: 5,
            room_number: "303",
            building: "Main Building",
            user_name: "Dr. James Wilson",
            user_email: "james.w@cict.edu.ph",
            user_role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null,
            date: "2024-01-17",
            start_time: "08:00",
            end_time: "10:00",
            purpose: "Software Engineering Workshop"
        }
    ],
    rooms: [
        {
            id: 1,
            room_number: "301",
            building: "Main Building",
            capacity: 40,
            type: "classroom",
            equipment: "Projector, Whiteboard, AC",
            is_available: true
        },
        {
            id: 2,
            room_number: "Lab 4",
            building: "ICT Building",
            capacity: 30,
            type: "lab",
            equipment: "30 Computers, Projector, AC",
            is_available: true
        },
        {
            id: 3,
            room_number: "202",
            building: "Science Building",
            capacity: 35,
            type: "classroom",
            equipment: "Whiteboard, AC",
            is_available: true
        },
        {
            id: 4,
            room_number: "Conference Room A",
            building: "Admin Building",
            capacity: 20,
            type: "conference",
            equipment: "Conference Table, Projector, AC",
            is_available: true
        },
        {
            id: 5,
            room_number: "303",
            building: "Main Building",
            capacity: 45,
            type: "classroom",
            equipment: "Smart TV, Whiteboard, AC",
            is_available: false
        },
        {
            id: 6,
            room_number: "Lab 5",
            building: "ICT Building",
            capacity: 25,
            type: "lab",
            equipment: "25 Computers, AC",
            is_available: true
        },
        {
            id: 7,
            room_number: "101",
            building: "Main Building",
            capacity: 50,
            type: "classroom",
            equipment: "Projector, Sound System, AC",
            is_available: true
        },
        {
            id: 8,
            room_number: "Conference Room B",
            building: "Admin Building",
            capacity: 15,
            type: "conference",
            equipment: "Whiteboard, TV, AC",
            is_available: true
        }
    ],
    users: [
        {
            id: 1,
            name: "System Administrator",
            email: "admin@cict.edu.ph",
            role: "admin",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        },
        {
            id: 2,
            name: "Dr. Sarah Chen",
            email: "sarah.chen@cict.edu.ph",
            role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        },
        {
            id: 3,
            name: "Prof. Michael Tan",
            email: "michael.tan@cict.edu.ph",
            role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        },
        {
            id: 4,
            name: "John Doe",
            email: "john.doe@student.cict.edu.ph",
            role: "student",
            student_id: "2023-00123",
            department: "BS in Information Technology",
            year: "3",
            block: "2"
        },
        {
            id: 5,
            name: "Jane Smith",
            email: "jane.smith@cict.edu.ph",
            role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        },
        {
            id: 6,
            name: "Robert Johnson",
            email: "robert.j@student.cict.edu.ph",
            role: "student",
            student_id: "2023-00245",
            department: "BS in Computer Science",
            year: "2",
            block: "1"
        },
        {
            id: 7,
            name: "Maria Garcia",
            email: "maria.g@cict.edu.ph",
            role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        },
        {
            id: 8,
            name: "David Wilson",
            email: "david.w@student.cict.edu.ph",
            role: "student",
            student_id: "2023-00378",
            department: "BS in Information Systems",
            year: "4",
            block: "2"
        },
        {
            id: 9,
            name: "Lisa Wong",
            email: "lisa.w@student.cict.edu.ph",
            role: "student",
            student_id: "2023-00456",
            department: "BTVTED - Computer System Servicing",
            year: "2",
            block: "1"
        },
        {
            id: 10,
            name: "Alex Rodriguez",
            email: "alex.r@student.cict.edu.ph",
            role: "student",
            student_id: "2023-00567",
            department: "BS in Information Technology",
            year: "1",
            block: "3"
        },
        {
            id: 11,
            name: "Dr. James Wilson",
            email: "james.w@cict.edu.ph",
            role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        },
        {
            id: 12,
            name: "Prof. Emily Davis",
            email: "emily.d@cict.edu.ph",
            role: "instructor",
            student_id: null,
            department: "CICT",
            year: null,
            block: null
        }
    ]
};

// State Management
let currentModal = null;
let itemToDelete = null;
let userToResetPassword = null;
let reservationAction = null;
let editingItem = null;

// DOM Elements
const elements = {
    pendingCount: document.getElementById('pendingCount'),
    roomCount: document.getElementById('roomCount'),
    userCount: document.getElementById('userCount'),
    availableRoomCount: document.getElementById('availableRoomCount'),
    pendingBadge: document.getElementById('pendingBadge'),
    roomBadge: document.getElementById('roomBadge'),
    userBadge: document.getElementById('userBadge'),
    pendingReservationsList: document.getElementById('pendingReservationsList'),
    roomsList: document.getElementById('roomsList'),
    usersList: document.getElementById('usersList'),
    noPendingReservations: document.getElementById('noPendingReservations'),
    toast: document.getElementById('toast'),
    modalOverlay: document.getElementById('modalOverlay'),
    // Modals
    userModal: document.getElementById('userModal'),
    roomModal: document.getElementById('roomModal'),
    profileModal: document.getElementById('profileModal'),
    calendarModal: document.getElementById('calendarModal'),
    logsModal: document.getElementById('logsModal'),
    deleteModal: document.getElementById('deleteModal'),
    resetPasswordModal: document.getElementById('resetPasswordModal'),
    reservationActionModal: document.getElementById('reservationActionModal'),
    // Buttons
    calendarBtn: document.getElementById('calendarBtn'),
    logsBtn: document.getElementById('logsBtn'),
    profileBtn: document.getElementById('profileBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    addRoomBtn: document.getElementById('addRoomBtn'),
    addUserBtn: document.getElementById('addUserBtn'),
    notificationBtn: document.getElementById('notificationBtn')
};

// Initialize the dashboard
function initDashboard() {
    updateStats();
    renderPendingReservations();
    renderRooms();
    renderUsers();
    setupEventListeners();
    
    // Show welcome message
    showToast('Welcome to Admin Dashboard!', 'success');
}

// Update statistics
function updateStats() {
    const pendingCount = staticData.pendingReservations.length;
    const roomCount = staticData.rooms.length;
    const userCount = staticData.users.length;
    const availableRoomCount = staticData.rooms.filter(room => room.is_available).length;
    
    if (elements.pendingCount) elements.pendingCount.textContent = pendingCount;
    if (elements.roomCount) elements.roomCount.textContent = roomCount;
    if (elements.userCount) elements.userCount.textContent = userCount;
    if (elements.availableRoomCount) elements.availableRoomCount.textContent = availableRoomCount;
    
    if (elements.pendingBadge) elements.pendingBadge.textContent = `${pendingCount} pending`;
    if (elements.roomBadge) elements.roomBadge.textContent = `${roomCount} rooms`;
    if (elements.userBadge) elements.userBadge.textContent = `${userCount} users`;
}

// Format time display
function formatTimeDisplay(timeString) {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes.padStart(2, '0')} ${period}`;
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = elements.toast;
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');
    
    if (!toast || !toastIcon || !toastMessage) return;
    
    // Set toast type
    toast.className = 'toast';
    toast.classList.add(`toast-${type}`);
    
    // Set icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    toastIcon.textContent = icons[type] || '✅';
    
    toastMessage.textContent = message;
    toast.style.display = 'block';
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// Close toast
if (elements.toast) {
    elements.toast.addEventListener('click', (e) => {
        if (e.target.classList.contains('toast-close')) {
            elements.toast.style.display = 'none';
        }
    });
}

// Open modal
function openModal(modal) {
    if (!modal || !elements.modalOverlay) return;
    
    if (currentModal) {
        closeModal(currentModal);
    }
    
    currentModal = modal;
    elements.modalOverlay.style.display = 'block';
    modal.style.display = 'block';
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal(modal) {
    if (!modal || !elements.modalOverlay) return;
    
    modal.style.display = 'none';
    elements.modalOverlay.style.display = 'none';
    currentModal = null;
    editingItem = null;
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// Close modal when clicking overlay
if (elements.modalOverlay) {
    elements.modalOverlay.addEventListener('click', () => {
        if (currentModal) {
            closeModal(currentModal);
        }
    });
}

// Render pending reservations (only instructors can make reservations)
function renderPendingReservations() {
    const list = elements.pendingReservationsList;
    const noData = elements.noPendingReservations;
    
    if (!list) return;
    
    list.innerHTML = '';
    
    // Filter to show only instructor reservations
    const instructorReservations = staticData.pendingReservations.filter(
        reservation => reservation.user_role === 'instructor'
    );
    
    if (instructorReservations.length === 0) {
        if (noData) noData.style.display = 'block';
        return;
    }
    
    if (noData) noData.style.display = 'none';
    
    instructorReservations.forEach(reservation => {
        const item = document.createElement('div');
        item.className = 'reservation-item';
        item.dataset.id = reservation.id;
        
        item.innerHTML = `
            <div class="item-header">
                <div>
                    <h3 class="item-title">${reservation.room_number} - ${reservation.building}</h3>
                    <p class="item-subtitle">By: ${reservation.user_name}</p>
                    <div class="user-details">
                        <span>${reservation.user_email}</span>
                        <span> • ${reservation.department}</span>
                        <span class="status-badge status-instructor">${reservation.user_role}</span>
                    </div>
                </div>
                <span class="status-badge status-pending">Pending</span>
            </div>
            
            <div class="item-details">
                <div>
                    <span class="detail-label">Date:</span>
                    <span class="detail-value">${reservation.date}</span>
                </div>
                <div>
                    <span class="detail-label">Time:</span>
                    <span class="detail-value">${formatTimeDisplay(reservation.start_time)} - ${formatTimeDisplay(reservation.end_time)}</span>
                </div>
            </div>
            
            <p class="item-purpose">
                <span class="detail-label">Purpose:</span> ${reservation.purpose}
            </p>
            
            <div class="item-actions">
                <button class="btn btn-sm btn-success approve-btn" data-id="${reservation.id}">
                    <i class="bi bi-check-circle"></i> Approve
                </button>
                <button class="btn btn-sm btn-danger reject-btn" data-id="${reservation.id}">
                    <i class="bi bi-x-circle"></i> Reject
                </button>
            </div>
        `;
        
        list.appendChild(item);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.approve-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            handleReservationAction(id, 'approve');
        });
    });
    
    document.querySelectorAll('.reject-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            handleReservationAction(id, 'reject');
        });
    });
}

// Render rooms
function renderRooms() {
    const list = elements.roomsList;
    if (!list) return;
    
    list.innerHTML = '';
    
    staticData.rooms.forEach(room => {
        const item = document.createElement('div');
        item.className = 'room-item';
        item.dataset.id = room.id;
        
        item.innerHTML = `
            <div class="item-header">
                <div>
                    <h3 class="item-title">${room.room_number}</h3>
                    <p class="item-subtitle">${room.building}</p>
                </div>
                <span class="status-badge ${room.is_available ? 'status-available' : 'status-unavailable'}">
                    ${room.is_available ? 'Available' : 'Unavailable'}
                </span>
            </div>
            
            <div class="item-details">
                <div>
                    <span class="detail-label">Capacity:</span>
                    <span class="detail-value">${room.capacity}</span>
                </div>
                <div>
                    <span class="detail-label">Type:</span>
                    <span class="detail-value">${room.type.charAt(0).toUpperCase() + room.type.slice(1)}</span>
                </div>
            </div>
            
            ${room.equipment ? `
                <p class="item-equipment">
                    <span class="detail-label">Equipment:</span> ${room.equipment}
                </p>
            ` : ''}
            
            <div class="item-actions">
                <button class="btn btn-sm btn-outline edit-room-btn" data-id="${room.id}">
                    <i class="bi bi-pencil"></i> Edit
                </button>
                <button class="btn btn-sm btn-outline toggle-availability-btn" data-id="${room.id}" data-available="${room.is_available}">
                    ${room.is_available ? 'Make Unavailable' : 'Make Available'}
                </button>
                <button class="btn btn-sm btn-danger delete-room-btn" data-id="${room.id}">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
        
        list.appendChild(item);
    });
    
    // Add event listeners
    document.querySelectorAll('.edit-room-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            handleEditRoom(id);
        });
    });
    
    document.querySelectorAll('.toggle-availability-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            const currentStatus = e.target.closest('button').dataset.available === 'true';
            handleToggleRoomAvailability(id, currentStatus);
        });
    });
    
    document.querySelectorAll('.delete-room-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            const room = staticData.rooms.find(r => r.id === id);
            if (room) {
                handleDeleteClick('room', id, room.room_number);
            }
        });
    });
}

// Render users
function renderUsers() {
    const list = elements.usersList;
    if (!list) return;
    
    list.innerHTML = '';
    
    staticData.users.forEach(user => {
        const item = document.createElement('div');
        item.className = 'user-item';
        item.dataset.id = user.id;
        
        const roleColor = user.role === 'admin' ? 'status-admin' :
                         user.role === 'instructor' ? 'status-instructor' : 'status-student';
        
        item.innerHTML = `
            <div class="user-item-header">
                <div class="user-avatar ${roleColor}">
                    ${user.role === 'admin' ? '👑' : user.role === 'instructor' ? '👨‍🏫' : '🎓'}
                </div>
                <div class="user-info">
                    <div class="item-header">
                        <div>
                            <h3 class="item-title">${user.name}</h3>
                            <p class="item-subtitle">${user.email}</p>
                        </div>
                        <span class="status-badge ${roleColor}">${user.role}</span>
                    </div>
                    ${user.department ? `<p class="user-department">${user.role === 'instructor' ? 'CICT' : user.department}</p>` : ''}
                    ${user.student_id ? `<p class="user-id">ID: ${user.student_id}</p>` : ''}
                    ${user.year && user.block ? `
                        <p class="user-year-block">
                            <span class="year-block-badge">Year ${user.year} • Block ${user.block}</span>
                        </p>
                    ` : ''}
                </div>
            </div>
            
            <div class="item-actions">
                <button class="btn btn-sm btn-outline edit-user-btn" data-id="${user.id}">
                    <i class="bi bi-pencil"></i> Edit
                </button>
                ${user.role !== 'admin' ? `
                    <button class="btn btn-sm btn-outline reset-password-btn" data-id="${user.id}">
                        <i class="bi bi-arrow-clockwise"></i> Reset PW
                    </button>
                    <button class="btn btn-sm btn-danger delete-user-btn" data-id="${user.id}">
                        <i class="bi bi-trash"></i>
                    </button>
                ` : ''}
            </div>
        `;
        
        list.appendChild(item);
    });
    
    // Add event listeners
    document.querySelectorAll('.edit-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            handleEditUser(id);
        });
    });
    
    document.querySelectorAll('.reset-password-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            const user = staticData.users.find(u => u.id === id);
            if (user) {
                handleResetPasswordClick(user);
            }
        });
    });
    
    document.querySelectorAll('.delete-user-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.closest('button').dataset.id);
            const user = staticData.users.find(u => u.id === id);
            if (user && user.role !== 'admin') {
                handleDeleteClick('user', id, user.name);
            }
        });
    });
}

// Handle reservation action
function handleReservationAction(reservationId, action) {
    const reservation = staticData.pendingReservations.find(r => r.id === reservationId);
    if (!reservation) return;
    
    reservationAction = {
        type: action,
        reservationId,
        userName: reservation.user_name,
        roomNumber: reservation.room_number,
        building: reservation.building
    };
    
    showReservationActionModal();
}

// Show reservation action modal
function showReservationActionModal() {
    if (!reservationAction || !elements.reservationActionModal) return;
    
    const modal = elements.reservationActionModal;
    const { type, userName, roomNumber, building } = reservationAction;
    
    const actionColor = type === 'approve' ? 'text-green-600' : 'text-red-600';
    const actionIcon = type === 'approve' ? '✅' : '❌';
    const actionText = type === 'approve' ? 'Approve' : 'Reject';
    
    modal.innerHTML = `
        <h2 class="modal-title ${actionColor}">
            ${actionIcon} Confirm ${actionText}
        </h2>
        <p class="modal-message">
            Are you sure you want to ${type} the reservation for <strong>"${userName}"</strong> 
            in room <strong>"${roomNumber} - ${building}"</strong>?
            ${type === 'reject' ? ' This action cannot be undone.' : ''}
        </p>
        <div class="modal-actions">
            <button class="btn btn-outline" id="cancelActionBtn">Cancel</button>
            <button class="btn ${type === 'approve' ? 'btn-success' : 'btn-danger'}" id="confirmActionBtn">
                ${actionText} Reservation
            </button>
        </div>
    `;
    
    openModal(modal);
    
    document.getElementById('cancelActionBtn').addEventListener('click', () => {
        closeModal(modal);
        reservationAction = null;
    });
    
    document.getElementById('confirmActionBtn').addEventListener('click', () => {
        handleReservationActionConfirm();
    });
}

// Confirm reservation action
function handleReservationActionConfirm() {
    if (!reservationAction) return;
    
    const { reservationId, type } = reservationAction;
    const index = staticData.pendingReservations.findIndex(r => r.id === reservationId);
    
    if (index !== -1) {
        staticData.pendingReservations.splice(index, 1);
        updateStats();
        renderPendingReservations();
        
        const toastType = type === 'approve' ? 'success' : 'error';
        showToast(`Reservation ${type} successfully`, toastType);
    }
    
    closeModal(elements.reservationActionModal);
    reservationAction = null;
}

// Handle edit room
function handleEditRoom(roomId) {
    const room = staticData.rooms.find(r => r.id === roomId);
    if (!room) return;
    
    editingItem = room;
    showRoomModal(true);
}

// Handle toggle room availability
function handleToggleRoomAvailability(roomId, currentStatus) {
    const roomIndex = staticData.rooms.findIndex(r => r.id === roomId);
    if (roomIndex === -1) return;
    
    staticData.rooms[roomIndex].is_available = !currentStatus;
    updateStats();
    renderRooms();
    
    showToast(`Room ${!currentStatus ? 'made available' : 'made unavailable'}`, 'info');
}

// Handle edit user
function handleEditUser(userId) {
    const user = staticData.users.find(u => u.id === userId);
    if (!user) return;
    
    editingItem = user;
    showUserModal(true);
}

// Handle reset password click
function handleResetPasswordClick(user) {
    userToResetPassword = user;
    showResetPasswordModal();
}

// Handle delete click
function handleDeleteClick(type, id, name) {
    itemToDelete = { type, id, name };
    showDeleteConfirmationModal();
}

// Show user modal
function showUserModal(isEdit = false) {
    const modal = elements.userModal;
    if (!modal) return;
    
    const title = isEdit ? 'Edit User' : 'Add New User';
    const user = isEdit ? editingItem : null;
    
    modal.innerHTML = `
        <h2 class="modal-title">${title}</h2>
        <form id="userForm" class="modal-form">
            <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" class="form-control" id="userName" required 
                       value="${user ? user.name : ''}">
            </div>
            
            <div class="form-group">
                <label class="form-label">Email *</label>
                <input type="email" class="form-control" id="userEmail" required 
                       value="${user ? user.email : ''}">
            </div>
            
            <div class="form-group">
                <label class="form-label">Role *</label>
                <select class="form-control" id="userRole" ${user && user.role === 'admin' ? 'disabled' : ''}>
                    <option value="student" ${user && user.role === 'student' ? 'selected' : ''}>Student</option>
                    <option value="instructor" ${user && user.role === 'instructor' ? 'selected' : ''}>Instructor</option>
                    ${!user ? '<option value="admin">Administrator</option>' : ''}
                </select>
                ${user && user.role === 'admin' ? 
                    '<p class="form-hint">Role cannot be changed for administrator accounts.</p>' : ''}
            </div>
            
            <div id="studentFields" style="${user && user.role === 'student' ? '' : 'display: none;'}">
                <div class="form-group">
                    <label class="form-label">Student ID *</label>
                    <input type="text" class="form-control" id="studentId" 
                           value="${user && user.student_id ? user.student_id : ''}">
                </div>
                
                <div class="form-group">
                    <label class="form-label">Course *</label>
                    <select class="form-control" id="course">
                        <option value="">Select course</option>
                        <option value="BS in Computer Science" ${user && user.department === 'BS in Computer Science' ? 'selected' : ''}>BS in Computer Science</option>
                        <option value="BS in Information Technology" ${user && user.department === 'BS in Information Technology' ? 'selected' : ''}>BS in Information Technology</option>
                        <option value="BS in Information Systems" ${user && user.department === 'BS in Information Systems' ? 'selected' : ''}>BS in Information Systems</option>
                        <option value="BTVTED - Computer System Servicing" ${user && user.department === 'BTVTED - Computer System Servicing' ? 'selected' : ''}>BTVTED - Computer System Servicing</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Year Level *</label>
                    <select class="form-control" id="yearLevel">
                        <option value="">Select year</option>
                        <option value="1" ${user && user.year === '1' ? 'selected' : ''}>Year 1</option>
                        <option value="2" ${user && user.year === '2' ? 'selected' : ''}>Year 2</option>
                        <option value="3" ${user && user.year === '3' ? 'selected' : ''}>Year 3</option>
                        <option value="4" ${user && user.year === '4' ? 'selected' : ''}>Year 4</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label class="form-label">Block/Section *</label>
                    <select class="form-control" id="blockSection">
                        <option value="">Select block</option>
                        <option value="1" ${user && user.block === '1' ? 'selected' : ''}>Block 1</option>
                        <option value="2" ${user && user.block === '2' ? 'selected' : ''}>Block 2</option>
                        <option value="3" ${user && user.department === 'BS in Information Technology' && user.block === '3' ? 'selected' : ''}>Block 3</option>
                        <option value="4" ${user && user.department === 'BS in Information Technology' && user.block === '4' ? 'selected' : ''}>Block 4</option>
                        <option value="5" ${user && user.department === 'BS in Information Technology' && user.block === '5' ? 'selected' : ''}>Block 5</option>
                    </select>
                </div>
            </div>
            
            <div class="form-group">
                <label class="form-label">Password ${isEdit ? '(leave blank to keep current)' : '*'}</label>
                <input type="password" class="form-control" id="password" ${!isEdit ? 'required' : ''}>
            </div>
            
            <div class="form-group">
                <label class="form-label">Confirm Password ${isEdit ? '' : '*'}</label>
                <input type="password" class="form-control" id="confirmPassword" ${!isEdit ? 'required' : ''}>
            </div>
            
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" id="cancelUserBtn">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update User' : 'Create User'}</button>
            </div>
        </form>
    `;
    
    openModal(modal);
    
    // Add event listeners
    document.getElementById('cancelUserBtn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Handle role change
    const roleSelect = document.getElementById('userRole');
    if (roleSelect) {
        roleSelect.addEventListener('change', function(e) {
            const studentFields = document.getElementById('studentFields');
            if (e.target.value === 'student') {
                studentFields.style.display = 'block';
            } else {
                studentFields.style.display = 'none';
            }
        });
    }
    
    // Handle form submission
    document.getElementById('userForm').addEventListener('submit', function(e) {
        e.preventDefault();
        handleSaveUser();
    });
}

// Show room modal
function showRoomModal(isEdit = false) {
    const modal = elements.roomModal;
    if (!modal) return;
    
    const title = isEdit ? 'Edit Room' : 'Add New Room';
    const room = isEdit ? editingItem : null;
    
    modal.innerHTML = `
        <h2 class="modal-title">${title}</h2>
        <form id="roomForm" class="modal-form">
            <div class="form-group">
                <label class="form-label">Room Number *</label>
                <input type="text" class="form-control" id="roomNumber" required 
                       value="${room ? room.room_number : ''}">
            </div>
            
            <div class="form-group">
                <label class="form-label">Building *</label>
                <input type="text" class="form-control" id="building" required 
                       value="${room ? room.building : ''}">
            </div>
            
            <div class="form-group">
                <label class="form-label">Capacity *</label>
                <input type="number" class="form-control" id="capacity" required min="1"
                       value="${room ? room.capacity : '30'}">
            </div>
            
            <div class="form-group">
                <label class="form-label">Room Type *</label>
                <select class="form-control" id="roomType">
                    <option value="classroom" ${room && room.type === 'classroom' ? 'selected' : ''}>Classroom</option>
                    <option value="lab" ${room && room.type === 'lab' ? 'selected' : ''}>Lab</option>
                    <option value="conference" ${room && room.type === 'conference' ? 'selected' : ''}>Conference Room</option>
                </select>
            </div>
            
            <div class="form-group">
                <label class="form-label">Equipment</label>
                <textarea class="form-control" id="equipment" rows="3">${room ? room.equipment : ''}</textarea>
            </div>
            
            <div class="form-check">
                <input type="checkbox" class="form-check-input" id="isAvailable" ${room ? (room.is_available ? 'checked' : '') : 'checked'}>
                <label class="form-check-label" for="isAvailable">Available for reservation</label>
            </div>
            
            <div class="modal-actions">
                <button type="button" class="btn btn-outline" id="cancelRoomBtn">Cancel</button>
                <button type="submit" class="btn btn-primary">${isEdit ? 'Update Room' : 'Create Room'}</button>
            </div>
        </form>
    `;
    
    openModal(modal);
    
    document.getElementById('cancelRoomBtn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    document.getElementById('roomForm').addEventListener('submit', function(e) {
        e.preventDefault();
        handleSaveRoom();
    });
}

// Show profile modal
function showProfileModal() {
    const modal = elements.profileModal;
    if (!modal) return;
    
    modal.innerHTML = `
        <div class="profile-modal">
            <div class="modal-header">
                <h2 class="modal-title">My Profile</h2>
                <button class="modal-close" id="closeProfileBtn">&times;</button>
            </div>
            
            <div class="profile-tabs">
                <button class="profile-tab active" data-tab="profile">👤 Profile Info</button>
                <button class="profile-tab" data-tab="password">🔒 Change Password</button>
            </div>
            
            <div class="tab-content active" id="profileTab">
                <div class="profile-info">
                    <div class="profile-avatar">
                        <div class="avatar-initial">A</div>
                    </div>
                    <div class="profile-details">
                        <h3>System Administrator</h3>
                        <p>admin@cict.edu.ph</p>
                        <span class="role-badge">System Administrator</span>
                    </div>
                </div>
                
                <div class="profile-grid">
                    <div class="profile-field">
                        <label>Role</label>
                        <div class="field-value">admin</div>
                    </div>
                    <div class="profile-field">
                        <label>Department</label>
                        <div class="field-value">CICT</div>
                    </div>
                </div>
                
                <div class="profile-field">
                    <label>Member Since</label>
                    <div class="field-value">January 1, 2024</div>
                </div>
            </div>
            
            <div class="tab-content" id="passwordTab">
                <form id="changePasswordForm">
                    <div class="form-group">
                        <label class="form-label">Current Password *</label>
                        <input type="password" class="form-control" id="currentPassword" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">New Password *</label>
                        <input type="password" class="form-control" id="newPassword" required minlength="6">
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Confirm New Password *</label>
                        <input type="password" class="form-control" id="confirmNewPassword" required minlength="6">
                    </div>
                    
                    <div class="modal-actions">
                        <button type="button" class="btn btn-outline" id="cancelPasswordBtn">Cancel</button>
                        <button type="submit" class="btn btn-primary">Change Password</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    openModal(modal);
    
    // Add event listeners
    document.getElementById('closeProfileBtn').addEventListener('click', () => {
        closeModal(modal);
    });
    
    // Tab switching
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.profile-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(`${this.dataset.tab}Tab`).classList.add('active');
        });
    });
    
    // Handle password change form
    const passwordForm = document.getElementById('changePasswordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmNewPassword').value;
            
            if (newPassword !== confirmPassword) {
                showToast('New passwords do not match', 'error');
                return;
            }
            
            if (newPassword.length < 6) {
                showToast('New password must be at least 6 characters long', 'error');
                return;
            }
            
            showToast('Password changed successfully', 'success');
            closeModal(modal);
        });
    }
}

// Show delete confirmation modal
function showDeleteConfirmationModal() {
    if (!itemToDelete || !elements.deleteModal) return;
    
    const modal = elements.deleteModal;
    const { type, name } = itemToDelete;
    
    modal.innerHTML = `
        <div class="delete-modal">
            <div class="modal-icon">
                <span>🗑️</span>
            </div>
            <h2 class="modal-title">Confirm Delete</h2>
            <p class="modal-subtitle">This action cannot be undone.</p>
            
            <p class="modal-message">
                Are you sure you want to delete ${type} <strong>"${name}"</strong>?
            </p>
            
            <div class="modal-actions">
                <button class="btn btn-outline" id="cancelDeleteBtn">Cancel</button>
                <button class="btn btn-danger" id="confirmDeleteBtn">Delete</button>
            </div>
        </div>
    `;
    
    openModal(modal);
    
    document.getElementById('cancelDeleteBtn').addEventListener('click', () => {
        closeModal(modal);
        itemToDelete = null;
    });
    
    document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
        handleConfirmDelete();
    });
}

// Show reset password modal
function showResetPasswordModal() {
    if (!userToResetPassword || !elements.resetPasswordModal) return;
    
    const modal = elements.resetPasswordModal;
    const { name } = userToResetPassword;
    
    modal.innerHTML = `
        <div class="reset-password-modal">
            <div class="modal-icon">
                <i class="bi bi-arrow-clockwise"></i>
            </div>
            <h2 class="modal-title">Reset Password</h2>
            <p class="modal-subtitle">Password will be reset to "password"</p>
            
            <p class="modal-message">
                Are you sure you want to reset password for <strong>"${name}"</strong>?
                The new password will be set to <strong>"password"</strong>.
            </p>
            
            <div class="modal-actions">
                <button class="btn btn-outline" id="cancelResetBtn">Cancel</button>
                <button class="btn btn-primary" id="confirmResetBtn">Reset Password</button>
            </div>
        </div>
    `;
    
    openModal(modal);
    
    document.getElementById('cancelResetBtn').addEventListener('click', () => {
        closeModal(modal);
        userToResetPassword = null;
    });
    
    document.getElementById('confirmResetBtn').addEventListener('click', () => {
        handleResetPasswordConfirm();
    });
}

// Handle save user
function handleSaveUser() {
    const form = document.getElementById('userForm');
    if (!form) return;
    
    const formData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value,
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirmPassword').value
    };
    
    // Validate password if creating new user or changing password
    if (!editingItem && (!formData.password || formData.password.length < 6)) {
        showToast('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (formData.password && formData.password !== formData.confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    if (formData.role === 'student') {
        formData.student_id = document.getElementById('studentId').value;
        formData.department = document.getElementById('course').value;
        formData.year = document.getElementById('yearLevel').value;
        formData.block = document.getElementById('blockSection').value;
    } else {
        formData.department = 'CICT';
        formData.student_id = null;
        formData.year = null;
        formData.block = null;
    }
    
    if (editingItem) {
        // Update existing user
        const index = staticData.users.findIndex(u => u.id === editingItem.id);
        if (index !== -1) {
            staticData.users[index] = {
                ...staticData.users[index],
                ...formData,
                id: staticData.users[index].id
            };
        }
        showToast('User updated successfully', 'info');
    } else {
        // Add new user
        const newUser = {
            id: staticData.users.length > 0 ? Math.max(...staticData.users.map(u => u.id)) + 1 : 1,
            ...formData
        };
        staticData.users.push(newUser);
        showToast('User created successfully', 'success');
    }
    
    updateStats();
    renderUsers();
    closeModal(elements.userModal);
}

// Handle save room
function handleSaveRoom() {
    const form = document.getElementById('roomForm');
    if (!form) return;
    
    const formData = {
        room_number: document.getElementById('roomNumber').value,
        building: document.getElementById('building').value,
        capacity: parseInt(document.getElementById('capacity').value),
        type: document.getElementById('roomType').value,
        equipment: document.getElementById('equipment').value,
        is_available: document.getElementById('isAvailable').checked
    };
    
    if (editingItem) {
        // Update existing room
        const index = staticData.rooms.findIndex(r => r.id === editingItem.id);
        if (index !== -1) {
            staticData.rooms[index] = {
                ...staticData.rooms[index],
                ...formData,
                id: staticData.rooms[index].id
            };
        }
        showToast('Room updated successfully', 'info');
    } else {
        // Add new room
        const newRoom = {
            id: staticData.rooms.length > 0 ? Math.max(...staticData.rooms.map(r => r.id)) + 1 : 1,
            ...formData
        };
        staticData.rooms.push(newRoom);
        showToast('Room created successfully', 'success');
    }
    
    updateStats();
    renderRooms();
    closeModal(elements.roomModal);
}

// Handle confirm delete
function handleConfirmDelete() {
    if (!itemToDelete) return;
    
    const { type, id } = itemToDelete;
    
    if (type === 'user') {
        const index = staticData.users.findIndex(u => u.id === id);
        if (index !== -1) {
            staticData.users.splice(index, 1);
        }
        showToast('User deleted successfully', 'error');
    } else if (type === 'room') {
        const index = staticData.rooms.findIndex(r => r.id === id);
        if (index !== -1) {
            staticData.rooms.splice(index, 1);
        }
        showToast('Room deleted successfully', 'error');
    }
    
    updateStats();
    renderUsers();
    renderRooms();
    closeModal(elements.deleteModal);
    itemToDelete = null;
}

// Handle reset password confirm
function handleResetPasswordConfirm() {
    if (!userToResetPassword) return;
    
    showToast(`Password reset to "password" for ${userToResetPassword.name}`, 'success');
    closeModal(elements.resetPasswordModal);
    userToResetPassword = null;
}

// Handle logout
function handleLogout() {
    // In a real application, you would:
    // 1. Call your logout API
    // 2. Clear any authentication tokens
    // 3. Redirect to login page
    
    // For static demo, we'll just redirect to login page
    // Replace 'login.html' with your actual login page URL
    showToast('Logging out...', 'info');
    
    // Simulate logout process
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Setup event listeners
function setupEventListeners() {
    // Modal buttons
    if (elements.calendarBtn) {
        elements.calendarBtn.addEventListener('click', () => {
            showToast('Calendar view would open here', 'info');
        });
    }
    
    if (elements.logsBtn) {
        elements.logsBtn.addEventListener('click', () => {
            showToast('Activity logs would open here', 'info');
        });
    }
    
    if (elements.profileBtn) {
        elements.profileBtn.addEventListener('click', showProfileModal);
    }
    
    if (elements.logoutBtn) {
        elements.logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (elements.addRoomBtn) {
        elements.addRoomBtn.addEventListener('click', () => showRoomModal(false));
    }
    
    if (elements.addUserBtn) {
        elements.addUserBtn.addEventListener('click', () => showUserModal(false));
    }
    
    // Notification bell
    if (elements.notificationBtn) {
        elements.notificationBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const dropdown = document.querySelector('.notification-dropdown');
            if (dropdown) {
                dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
            }
        });
    }
    
    // Close notification dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.notification-container')) {
            const dropdown = document.querySelector('.notification-dropdown');
            if (dropdown) {
                dropdown.style.display = 'none';
            }
        }
    });
    
    // Prevent body scroll when modal is open (for mobile)
    document.addEventListener('touchmove', function(e) {
        if (currentModal) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);

// Handle keyboard events
document.addEventListener('keydown', function(e) {
    // Close modal on Escape key
    if (e.key === 'Escape' && currentModal) {
        closeModal(currentModal);
    }
    
    // Close toast on Escape key
    if (e.key === 'Escape' && elements.toast && elements.toast.style.display === 'block') {
        elements.toast.style.display = 'none';
    }
});