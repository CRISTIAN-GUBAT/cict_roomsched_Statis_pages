// Mock Data
const mockData = {
    currentUser: {
        id: 1,
        name: "Dr. Jane Smith",
        email: "jane.smith@university.edu",
        department: "College of Information and Communications Technology",
        role: "instructor",
        created_at: "2020-01-15"
    },
    
    rooms: [
        { id: 1, room_number: "101", building: "CICT Building", capacity: 30, type: "lecture", equipment: "Projector, Whiteboard", is_available: true },
        { id: 2, room_number: "102", building: "CICT Building", capacity: 40, type: "lecture", equipment: "Smart TV, Whiteboard", is_available: true },
        { id: 3, room_number: "103", building: "CICT Building", capacity: 25, type: "laboratory", equipment: "Computers (25 units), Projector", is_available: true },
        { id: 4, room_number: "201", building: "CICT Building", capacity: 35, type: "lecture", equipment: "Projector, Sound System", is_available: true },
        { id: 5, room_number: "202", building: "CICT Building", capacity: 50, type: "lecture", equipment: "Smart Board, Projector", is_available: true },
        { id: 6, room_number: "203", building: "CICT Building", capacity: 20, type: "conference", equipment: "Conference Table, Projector", is_available: true },
        { id: 7, room_number: "301", building: "CICT Building", capacity: 45, type: "lecture", equipment: "Dual Projectors, Whiteboard", is_available: false },
        { id: 8, room_number: "302", building: "CICT Building", capacity: 30, type: "laboratory", equipment: "Computers (30 units), Server", is_available: false }
    ],
    
    reservations: [
        {
            id: 1,
            room_id: 1,
            date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
            start_time: "09:00",
            end_time: "11:00",
            purpose: "Lecture",
            course: "BS in Information Technology",
            year: "3",
            block: "1",
            status: "approved",
            admin_notes: "",
            room: { room_number: "101", building: "CICT Building", type: "lecture" }
        },
        {
            id: 2,
            room_id: 3,
            date: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0], // Day after tomorrow
            start_time: "13:00",
            end_time: "15:00",
            purpose: "Laboratory",
            course: "BS in Computer Science",
            year: "2",
            block: "2",
            status: "pending",
            admin_notes: "",
            room: { room_number: "103", building: "CICT Building", type: "laboratory" }
        },
        {
            id: 3,
            room_id: 4,
            date: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
            start_time: "10:00",
            end_time: "12:00",
            purpose: "Project Defense",
            course: "BS in Information Systems",
            year: "4",
            block: "1",
            status: "approved",
            admin_notes: "Bring your project documentation",
            room: { room_number: "201", building: "CICT Building", type: "lecture" }
        },
        {
            id: 4,
            room_id: 2,
            date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
            start_time: "14:00",
            end_time: "16:00",
            purpose: "Quiz",
            course: "BS in Information Technology",
            year: "1",
            block: "3",
            status: "completed",
            admin_notes: "",
            room: { room_number: "102", building: "CICT Building", type: "lecture" }
        },
        {
            id: 5,
            room_id: 5,
            date: new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0], // Two days ago
            start_time: "08:00",
            end_time: "10:00",
            purpose: "Meeting",
            course: "BTVTED - Computer System Servicing",
            year: "3",
            block: "1",
            status: "cancelled",
            admin_notes: "Cancelled due to schedule conflict",
            room: { room_number: "202", building: "CICT Building", type: "lecture" }
        },
        {
            id: 6,
            room_id: 6,
            date: new Date(Date.now() + 4 * 86400000).toISOString().split('T')[0],
            start_time: "15:00",
            end_time: "17:00",
            purpose: "Activity",
            course: "BS in Information Technology",
            year: "2",
            block: "4",
            status: "pending",
            admin_notes: "",
            room: { room_number: "203", building: "CICT Building", type: "conference" }
        },
        {
            id: 7,
            room_id: 1,
            date: new Date().toISOString().split('T')[0], // Today
            start_time: "13:00",
            end_time: "15:00",
            purpose: "Lecture",
            course: "BS in Computer Science",
            year: "3",
            block: "1",
            status: "active",
            admin_notes: "",
            room: { room_number: "101", building: "CICT Building", type: "lecture" }
        }
    ],
    
    courseOptions: [
        {
            value: "BS in Information Technology",
            label: "BS in Information Technology",
            blocks: {
                year1: ["1", "2", "3", "4", "5"],
                year2: ["1", "2", "3", "4", "5"],
                year3: ["1", "2", "3", "4", "5"],
                year4: ["1", "2", "3", "4", "5"]
            }
        },
        {
            value: "BS in Computer Science",
            label: "BS in Computer Science",
            blocks: {
                year1: ["1", "2"],
                year2: ["1", "2"],
                year3: ["1", "2"],
                year4: ["1", "2"]
            }
        },
        {
            value: "BS in Information Systems",
            label: "BS in Information Systems",
            blocks: {
                year1: ["1", "2"],
                year2: ["1", "2"],
                year3: ["1", "2"],
                year4: ["1", "2"]
            }
        },
        {
            value: "BTVTED - Computer System Servicing",
            label: "BTVTED - Computer System Servicing",
            blocks: {
                year1: ["1", "2"],
                year2: ["1", "2"],
                year3: ["1", "2"],
                year4: ["1", "2"]
            }
        }
    ]
};

// State
let state = {
    reservations: [...mockData.reservations],
    rooms: [...mockData.rooms],
    filterData: {
        date: '',
        start_time: '',
        end_time: '',
        capacity: 0
    },
    selectedReservation: null,
    reservationToCancel: null,
    currentTab: 'current',
    selectedCalendarDate: new Date().toISOString().split('T')[0] // Today as default
};

// DOM Elements
const elements = {
    // Modals
    modals: {
        calendar: document.getElementById('calendar-modal'),
        allRooms: document.getElementById('all-rooms-modal'),
        reservation: document.getElementById('reservation-modal'),
        filter: document.getElementById('filter-modal'),
        profile: document.getElementById('profile-modal'),
        cancel: document.getElementById('cancel-modal'),
        deleteAll: document.getElementById('delete-all-modal'),
        edit: document.getElementById('edit-modal')
    },
    
    // Buttons
    buttons: {
        calendarBtn: document.getElementById('calendar-btn'),
        profileBtn: document.getElementById('profile-btn'),
        logoutBtn: document.getElementById('logout-btn'),
        filterBtn: document.getElementById('filter-btn'),
        viewAllBtn: document.getElementById('view-all-btn'),
        clearFilters: document.getElementById('clear-filters'),
        makeReservationBtn: document.getElementById('make-reservation-btn'),
        deleteAllHistory: document.getElementById('delete-all-history'),
        confirmCancel: document.getElementById('confirm-cancel'),
        confirmDeleteAll: document.getElementById('confirm-delete-all'),
        clearFiltersBtn: document.getElementById('clear-filters-btn')
    },
    
    // Forms
    forms: {
        reservation: document.getElementById('reservation-form'),
        filter: document.getElementById('filter-form'),
        password: document.getElementById('password-form')
    },
    
    // Selects
    selects: {
        room: document.getElementById('room-select'),
        course: document.getElementById('course-select'),
        year: document.getElementById('year-select'),
        block: document.getElementById('block-select'),
        purpose: document.getElementById('purpose-select')
    },
    
    // Inputs
    inputs: {
        reservationDate: document.getElementById('reservation-date'),
        startTime: document.getElementById('start-time'),
        endTime: document.getElementById('end-time'),
        filterDate: document.getElementById('filter-date'),
        filterStartTime: document.getElementById('filter-start-time'),
        filterEndTime: document.getElementById('filter-end-time'),
        filterCapacity: document.getElementById('filter-capacity'),
        currentPassword: document.getElementById('current-password'),
        newPassword: document.getElementById('new-password'),
        confirmPassword: document.getElementById('confirm-password')
    },
    
    // Tab buttons
    tabButtons: document.querySelectorAll('.tab-btn'),
    profileTabButtons: document.querySelectorAll('.profile-tab-btn'),
    
    // Content areas
    currentReservations: document.getElementById('current-reservations'),
    historyReservations: document.getElementById('history-reservations'),
    roomsList: document.getElementById('rooms-list'),
    calendarContainer: document.querySelector('.calendar-container'),
    allRoomsContainer: document.querySelector('.modal-body'), // For all rooms modal
    
    // Stats
    totalReservations: document.getElementById('total-reservations'),
    approvedReservations: document.getElementById('approved-reservations'),
    pendingReservations: document.getElementById('pending-reservations'),
    availableRooms: document.getElementById('available-rooms'),
    currentCount: document.getElementById('current-count'),
    historyCount: document.getElementById('history-count'),
    historyCountText: document.getElementById('history-count-text'),
    historyCountModal: document.getElementById('history-count-modal'),
    availableRoomCount: document.getElementById('available-room-count'),
    filterBadge: document.getElementById('filter-badge'),
    
    // Toast
    toast: document.getElementById('toast'),
    
    // Cancel modal details
    cancelRoom: document.getElementById('cancel-room'),
    cancelTime: document.getElementById('cancel-time'),
    cancelCourse: document.getElementById('cancel-course'),
    
    // Notification bell
    notificationBell: document.getElementById('notification-bell'),
    notificationCount: document.querySelector('.notification-count')
};

// Utility Functions
function formatTime(time) {
    try {
        const timeParts = time.split(':');
        const hours = parseInt(timeParts[0], 10);
        const minutes = timeParts[1];
        
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHour = hours % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    } catch {
        return time;
    }
}

function formatDisplayDate(dateString) {
    try {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    } catch {
        return dateString;
    }
}

function formatDateTime(dateString, startTime, endTime) {
    try {
        const date = new Date(dateString);
        const day = date.toLocaleDateString('en-US', { weekday: 'long' });
        const formattedDate = formatDisplayDate(dateString);
        return `${day}, ${formattedDate} at ${formatTime(startTime)} - ${formatTime(endTime)}`;
    } catch {
        return `${dateString} at ${startTime} - ${endTime}`;
    }
}

function calculateReservationStatus(reservation) {
    const now = new Date();
    const reservationDate = new Date(reservation.date);
    
    // If status is already manually set, keep it
    if (['cancelled', 'rejected', 'completed'].includes(reservation.status)) {
        return reservation.status;
    }
    
    // Check if it's approved and today
    if (reservation.status === 'approved') {
        const today = new Date();
        const reservationDay = new Date(reservationDate.getFullYear(), reservationDate.getMonth(), reservationDate.getDate());
        const todayDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        // If it's today, check if it's active
        if (reservationDay.getTime() === todayDay.getTime()) {
            const [startHours, startMinutes] = reservation.start_time.split(':').map(Number);
            const [endHours, endMinutes] = reservation.end_time.split(':').map(Number);
            
            const startTime = new Date(reservationDate);
            startTime.setHours(startHours, startMinutes, 0, 0);
            
            const endTime = new Date(reservationDate);
            endTime.setHours(endHours, endMinutes, 0, 0);
            
            if (now >= startTime && now <= endTime) {
                return 'active';
            } else if (now > endTime) {
                return 'completed';
            }
        }
        
        // If it's in the past
        if (reservationDate < today && reservationDay.getTime() !== todayDay.getTime()) {
            return 'completed';
        }
    }
    
    return reservation.status;
}

function getStatusConfig(status) {
    const configs = {
        approved: {
            color: 'status-approved',
            icon: '✅',
            text: 'APPROVED'
        },
        pending: {
            color: 'status-pending',
            icon: '⚡',
            text: 'PENDING'
        },
        active: {
            color: 'status-active',
            icon: '🔵',
            text: 'ACTIVE NOW'
        },
        completed: {
            color: 'status-completed',
            icon: '🟣',
            text: 'COMPLETED'
        },
        cancelled: {
            color: 'status-cancelled',
            icon: '🛑',
            text: 'CANCELLED'
        },
        rejected: {
            color: 'status-rejected',
            icon: '❌',
            text: 'REJECTED'
        }
    };
    
    return configs[status] || { color: 'status-pending', icon: '📋', text: status.toUpperCase() };
}

function showToast(message, type = 'success') {
    const toast = elements.toast;
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function openModal(modalId) {
    const modal = elements.modals[modalId];
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // If opening calendar modal, generate calendar
        if (modalId === 'calendar') {
            generateCalendar();
        }
        
        // If opening all rooms modal, load all rooms
        if (modalId === 'allRooms') {
            loadAllRooms();
        }
    }
}

function closeModal(modalId) {
    const modal = elements.modals[modalId];
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function closeAllModals() {
    Object.keys(elements.modals).forEach(modalId => {
        closeModal(modalId);
    });
}

// NEW: Generate Calendar like student dashboard
function generateCalendar() {
    const calendarContainer = elements.calendarContainer;
    if (!calendarContainer) return;
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Get first day of month and number of days
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // Month names
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Day names
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Get reservations for the selected date
    const selectedDateReservations = state.reservations.filter(res => {
        return res.date === state.selectedCalendarDate;
    });
    
    // Generate calendar HTML
    let calendarHTML = `
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
            <!-- Calendar -->
            <div>
                <div style="background: white; border: 1px solid #E5E7EB; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                        <button class="btn btn-outline btn-sm prev-month-btn">
                            <i class="fas fa-chevron-left mr-1"></i> Prev
                        </button>
                        <h3 style="font-size: 1.25rem; font-weight: 800; color: #1f2937;">
                            ${monthNames[currentMonth]} ${currentYear}
                        </h3>
                        <button class="btn btn-outline btn-sm next-month-btn">
                            Next <i class="fas fa-chevron-right ml-1"></i>
                        </button>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem; margin-bottom: 1rem;">
                        ${dayNames.map(day => `
                            <div style="text-align: center; font-weight: 600; color: #6B7280; padding: 0.5rem; background: linear-gradient(to right, #F3F4F6, #E5E7EB); border-radius: 0.5rem;">
                                ${day}
                            </div>
                        `).join('')}
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem;">
    `;
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += `<div style="height: 5rem; padding: 0.5rem; border: 1px solid #E5E7EB; border-radius: 0.75rem;"></div>`;
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const dateString = date.toISOString().split('T')[0];
        const isToday = date.toDateString() === today.toDateString();
        const isSelected = dateString === state.selectedCalendarDate;
        
        // Count reservations for this day
        const dayReservations = state.reservations.filter(res => res.date === dateString);
        const hasReservations = dayReservations.length > 0;
        
        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}" 
                 data-date="${dateString}"
                 style="height: 5rem; padding: 0.5rem; border: 1px solid #E5E7EB; border-radius: 0.75rem; display: flex; flex-direction: column; cursor: pointer; transition: all 0.2s; ${isToday ? 'background: linear-gradient(to bottom right, rgba(123, 1, 16, 0.1), rgba(139, 0, 21, 0.15)); border-color: rgba(123, 1, 16, 0.2);' : ''} ${isSelected ? 'border: 2px solid #7B0110; background: white; box-shadow: 0 0 0 2px rgba(123, 1, 16, 0.1);' : ''}">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <span style="font-weight: 600; font-size: 1.125rem; ${date.getDay() === 0 ? 'color: #EF4444;' : date.getDay() === 6 ? 'color: #3B82F6;' : ''}">
                        ${day}
                    </span>
                    ${hasReservations ? `
                        <span style="font-size: 0.75rem; background: linear-gradient(to right, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.2)); color: #1D4ED8; padding: 0.125rem 0.375rem; border-radius: 9999px; font-weight: 600;">
                            ${dayReservations.length}
                        </span>
                    ` : ''}
                </div>
                <div style="margin-top: 0.25rem; overflow: hidden; flex: 1;">
                    ${dayReservations.slice(0, 2).map(res => `
                        <div style="font-size: 0.75rem; padding: 0.125rem 0.25rem; border-radius: 0.375rem; margin-top: 0.125rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: linear-gradient(to right, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.2)); color: #1D4ED8;">
                            ${res.room.room_number}
                        </div>
                    `).join('')}
                    ${dayReservations.length > 2 ? `
                        <div style="font-size: 0.75rem; padding: 0.125rem 0.25rem; border-radius: 0.375rem; margin-top: 0.125rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: linear-gradient(to right, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.2)); color: #065F46;">
                            +${dayReservations.length - 2} more
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }
    
    calendarHTML += `
                    </div>
                </div>
            </div>
            
            <!-- Selected Date Details -->
            <div>
                <div style="background: linear-gradient(to bottom right, rgba(123, 1, 16, 0.1), rgba(139, 0, 21, 0.15)); border: 1px solid rgba(123, 1, 16, 0.2); border-radius: 1rem; padding: 1.5rem; height: 100%; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                    <h3 style="font-size: 1.25rem; font-weight: 800; color: #1f2937; margin-bottom: 1.5rem;">
                        Reservations for <span style="color: #7B0110;">${formatDisplayDate(state.selectedCalendarDate)}</span>
                    </h3>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem; max-height: 300px; overflow-y: auto; padding-right: 0.5rem;">
    `;
    
    if (selectedDateReservations.length === 0) {
        calendarHTML += `
            <div style="text-align: center; padding: 3rem 1rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;">📅</div>
                <p style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">No reservations</p>
                <p style="font-size: 0.875rem; color: #6B7280;">No reservations scheduled for this date</p>
            </div>
        `;
    } else {
        selectedDateReservations.forEach(reservation => {
            const status = calculateReservationStatus(reservation);
            const statusConfig = getStatusConfig(status);
            const courseInfo = reservation.course && reservation.year && reservation.block 
                ? `${reservation.course} • Year ${reservation.year} • Block ${reservation.block}`
                : '';
            
            calendarHTML += `
                <div style="background: white; border-radius: 0.75rem; padding: 1rem; border: 1px solid #E5E7EB; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                        <div>
                            <h4 style="font-weight: 800; color: #1f2937;">${reservation.room.room_number} - ${reservation.room.building}</h4>
                            <p style="font-size: 0.875rem; color: #6B7280; font-weight: 500;">${formatTime(reservation.start_time)} - ${formatTime(reservation.end_time)}</p>
                        </div>
                        <span style="padding: 0.25rem 0.5rem; font-size: 0.75rem; font-weight: 700; border-radius: 9999px; background: linear-gradient(to right, rgba(${status === 'approved' ? '16, 185, 129, 0.1' : status === 'pending' ? '251, 191, 36, 0.1' : '239, 68, 68, 0.1'}), rgba(${status === 'approved' ? '16, 185, 129, 0.2' : status === 'pending' ? '251, 191, 36, 0.2' : '239, 68, 68, 0.2'})); color: ${status === 'approved' ? '#065F46' : status === 'pending' ? '#92400E' : '#7F1D1D'}; border: 1px solid rgba(${status === 'approved' ? '16, 185, 129, 0.2' : status === 'pending' ? '251, 191, 36, 0.2' : '239, 68, 68, 0.2'});">
                            ${status}
                        </span>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                        <p style="font-size: 0.875rem; font-weight: 600; color: #1f2937;">${reservation.purpose}</p>
                        ${courseInfo ? `
                            <p style="font-size: 0.75rem; color: #6B7280; font-weight: 500;">${courseInfo}</p>
                        ` : ''}
                        <p style="font-size: 0.875rem; color: #4B5563; font-weight: 500; overflow: hidden; text-overflow: ellipsis;">
                            Instructor: ${mockData.currentUser.name}
                        </p>
                    </div>
                </div>
            `;
        });
    }
    
    calendarHTML += `
                    </div>
                </div>
            </div>
        </div>
    `;
    
    calendarContainer.innerHTML = calendarHTML;
    
    // Add event listeners to calendar days
    document.querySelectorAll('.calendar-day').forEach(day => {
        day.addEventListener('click', () => {
            const date = day.dataset.date;
            state.selectedCalendarDate = date;
            generateCalendar(); // Regenerate calendar with new selected date
        });
    });
    
    // Add event listeners to prev/next buttons
    document.querySelectorAll('.prev-month-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('Previous month would load here', 'info');
        });
    });
    
    document.querySelectorAll('.next-month-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('Next month would load here', 'info');
        });
    });
}

// NEW: Load All Rooms in modal
function loadAllRooms() {
    const container = document.querySelector('#all-rooms-modal .modal-body');
    if (!container) return;
    
    const allRooms = [...state.rooms]; // Get all rooms
    
    let roomsHTML = `
        <div style="background: white; border: 1px solid #E5E7EB; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                <h3 style="font-size: 1.25rem; font-weight: 800; color: #1f2937;">
                    All Rooms in CICT Building
                </h3>
                <span style="font-size: 0.875rem; font-weight: 600; color: #7B0110; background: linear-gradient(to right, rgba(123, 1, 16, 0.1), rgba(139, 0, 21, 0.2)); padding: 0.375rem 0.75rem; border-radius: 9999px; border: 1px solid rgba(123, 1, 16, 0.2);">
                    ${allRooms.length} total rooms
                </span>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1rem;">
    `;
    
    if (allRooms.length === 0) {
        roomsHTML += `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem;">
                <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;">🏢</div>
                <p style="font-size: 1.125rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">No rooms available</p>
                <p style="font-size: 0.875rem; color: #6B7280;">All rooms are currently unavailable</p>
            </div>
        `;
    } else {
        allRooms.forEach(room => {
            roomsHTML += `
                <div style="background: linear-gradient(to right, rgba(59, 130, 246, 0.1), rgba(103, 232, 249, 0.15)); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 1rem; padding: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
                        <div>
                            <h4 style="font-weight: 800; color: #1f2937; font-size: 1.125rem; margin-bottom: 0.25rem;">Room ${room.room_number}</h4>
                            <p style="color: #1f2937; font-size: 0.875rem; font-weight: 600;">${room.building}</p>
                        </div>
                        <span style="padding: 0.375rem 0.75rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 800; border: 1px solid; ${room.is_available ? 'background: linear-gradient(to right, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.2)); color: #065F46; border-color: rgba(34, 197, 94, 0.2);' : 'background: linear-gradient(to right, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.2)); color: #7F1D1D; border-color: rgba(239, 68, 68, 0.2);'}">
                            ${room.is_available ? 'Available' : 'Unavailable'}
                        </span>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; font-size: 0.875rem; color: #4B5563; margin-bottom: 0.75rem;">
                        <div>
                            <span style="color: #6B7280; font-weight: 500;">Capacity:</span>
                            <span style="font-weight: 600;">${room.capacity} seats</span>
                        </div>
                        <div>
                            <span style="color: #6B7280; font-weight: 500;">Type:</span>
                            <span style="font-weight: 600; text-transform: capitalize;">${room.type}</span>
                        </div>
                    </div>
                    
                    ${room.equipment ? `
                        <p style="font-size: 0.875rem; color: #1f2937; font-weight: 500; margin-bottom: 0.75rem;">
                            <span style="color: #6B7280; font-weight: 500;">Equipment:</span> ${room.equipment}
                        </p>
                    ` : ''}
                    
                    <div style="padding-top: 0.75rem; border-top: 1px solid rgba(59, 130, 246, 0.2); font-size: 0.75rem; font-weight: 700; color: #1D4ED8;">
                        📅 ${Math.floor(Math.random() * 10)} total reservations
                    </div>
                </div>
            `;
        });
    }
    
    roomsHTML += `
            </div>
        </div>
    `;
    
    container.innerHTML = roomsHTML;
}

// Data Loading Functions
function loadRooms() {
    const roomsList = elements.roomsList;
    const noRooms = document.getElementById('no-rooms');
    
    if (!roomsList) return;
    
    // Filter rooms based on current filter data
    let filteredRooms = state.rooms.filter(room => room.is_available);
    
    if (state.filterData.capacity > 0) {
        filteredRooms = filteredRooms.filter(room => room.capacity >= state.filterData.capacity);
    }
    
    // Update available rooms count
    elements.availableRooms.textContent = filteredRooms.length;
    elements.availableRoomCount.textContent = `${filteredRooms.length} available`;
    
    // Show/hide filter badge
    if (state.filterData.date || state.filterData.capacity > 0) {
        elements.filterBadge.classList.remove('hidden');
    } else {
        elements.filterBadge.classList.add('hidden');
    }
    
    // Clear current rooms
    roomsList.innerHTML = '';
    
    if (filteredRooms.length === 0) {
        noRooms.classList.remove('hidden');
        return;
    }
    
    noRooms.classList.add('hidden');
    
    // Add rooms to list
    filteredRooms.forEach(room => {
        const roomElement = document.createElement('div');
        roomElement.className = 'room-item';
        roomElement.innerHTML = `
            <div class="room-header">
                <div>
                    <h3 class="room-number">Room ${room.room_number}</h3>
                    <p class="room-building">${room.building}</p>
                </div>
                <span class="room-available">Available</span>
            </div>
            
            <div class="room-details-grid">
                <div class="room-detail">
                    <span class="detail-label">Capacity:</span>
                    <span class="detail-value">${room.capacity} seats</span>
                </div>
                <div class="room-detail">
                    <span class="detail-label">Type:</span>
                    <span class="detail-value capitalize">${room.type}</span>
                </div>
            </div>
            
            ${room.equipment ? `
                <p class="room-equipment">
                    <span class="detail-label">Equipment:</span> ${room.equipment}
                </p>
            ` : ''}
            
            <button class="btn btn-primary btn-sm mt-4 w-full reserve-room-btn" data-room-id="${room.id}">
                Reserve This Room
            </button>
        `;
        
        roomsList.appendChild(roomElement);
    });
    
    // Add event listeners to reserve buttons
    document.querySelectorAll('.reserve-room-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const roomId = parseInt(e.target.dataset.roomId);
            const room = state.rooms.find(r => r.id === roomId);
            if (room) {
                openReservationModal(room);
            }
        });
    });
}

function loadReservations() {
    // Calculate current and history reservations
    const currentReservations = state.reservations.filter(res => {
        const status = calculateReservationStatus(res);
        return ['pending', 'approved', 'active'].includes(status);
    });
    
    const historyReservations = state.reservations.filter(res => {
        const status = calculateReservationStatus(res);
        return ['completed', 'cancelled', 'rejected'].includes(status);
    });
    
    // Update counts
    elements.totalReservations.textContent = state.reservations.length;
    elements.approvedReservations.textContent = state.reservations.filter(r => r.status === 'approved').length;
    elements.pendingReservations.textContent = state.reservations.filter(r => r.status === 'pending').length;
    elements.currentCount.textContent = currentReservations.length;
    elements.historyCount.textContent = historyReservations.length;
    elements.historyCountText.textContent = `Showing ${historyReservations.length} completed/rejected/cancelled reservations`;
    elements.historyCountModal.textContent = historyReservations.length;
    
    // Load current reservations
    loadReservationList(elements.currentReservations, currentReservations, false);
    
    // Load history reservations
    loadReservationList(elements.historyReservations, historyReservations, true);
}

function loadReservationList(container, reservations, isHistory) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (reservations.length === 0) {
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `
            <div class="text-6xl mb-4">${isHistory ? '📜' : '📋'}</div>
            <p class="text-lg font-semibold mb-2">No ${isHistory ? 'reservation history' : 'current reservations'}</p>
            <p class="text-sm font-semibold">${isHistory ? 'Completed, rejected, and cancelled reservations will appear here' : 'Start by making your first reservation'}</p>
            ${!isHistory ? `
                <button class="btn btn-primary mt-6" id="first-reservation-btn">
                    Make Your First Reservation
                </button>
            ` : ''}
        `;
        container.appendChild(emptyState);
        
        if (!isHistory) {
            document.getElementById('first-reservation-btn')?.addEventListener('click', () => {
                openReservationModal();
            });
        }
        return;
    }
    
    reservations.forEach(reservation => {
        const status = calculateReservationStatus(reservation);
        const statusConfig = getStatusConfig(status);
        const courseInfo = reservation.course && reservation.year && reservation.block 
            ? `${reservation.course} • Year ${reservation.year} • Block ${reservation.block}`
            : '';
        
        const canCancel = ['pending', 'approved'].includes(status) && !isHistory;
        const canEdit = status === 'pending' && !isHistory;
        
        const reservationElement = document.createElement('div');
        reservationElement.className = `reservation-item ${isHistory ? 'history' : ''}`;
        reservationElement.innerHTML = `
            <div class="reservation-header">
                <div>
                    <h3 class="reservation-room">Room ${reservation.room.room_number}</h3>
                    <p class="reservation-building">${reservation.room.building} • ${reservation.room.type}</p>
                    ${courseInfo ? `
                        <div class="mt-2">
                            <span class="course-badge">
                                📚 ${courseInfo}
                            </span>
                        </div>
                    ` : ''}
                </div>
                <span class="reservation-status ${statusConfig.color}">
                    ${statusConfig.icon} ${statusConfig.text}
                </span>
            </div>
            
            <div class="reservation-details-grid">
                <div class="reservation-detail">
                    <span class="detail-label">Date:</span>
                    <span class="detail-value">${formatDisplayDate(reservation.date)}</span>
                </div>
                <div class="reservation-detail">
                    <span class="detail-label">Time:</span>
                    <span class="detail-value">${formatTime(reservation.start_time)} - ${formatTime(reservation.end_time)}</span>
                </div>
            </div>
            
            <p class="reservation-purpose">
                <span class="detail-label">Purpose:</span> ${reservation.purpose}
            </p>
            
            ${reservation.admin_notes ? `
                <p class="reservation-notes">
                    <span class="detail-label">Notes:</span> ${reservation.admin_notes}
                </p>
            ` : ''}
            
            ${!isHistory ? `
                <div class="reservation-actions">
                    ${canEdit ? `
                        <button class="btn btn-outline btn-sm edit-reservation-btn" data-reservation-id="${reservation.id}">
                            <i class="fas fa-edit mr-2"></i>Edit
                        </button>
                    ` : ''}
                    ${canCancel ? `
                        <button class="btn btn-danger btn-sm cancel-reservation-btn" data-reservation-id="${reservation.id}">
                            Cancel
                        </button>
                    ` : ''}
                </div>
            ` : ''}
        `;
        
        container.appendChild(reservationElement);
    });
    
    // Add event listeners
    if (!isHistory) {
        document.querySelectorAll('.edit-reservation-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const reservationId = parseInt(e.target.closest('.edit-reservation-btn').dataset.reservationId);
                const reservation = state.reservations.find(r => r.id === reservationId);
                if (reservation) {
                    openEditReservationModal(reservation);
                }
            });
        });
        
        document.querySelectorAll('.cancel-reservation-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const reservationId = parseInt(e.target.closest('.cancel-reservation-btn').dataset.reservationId);
                const reservation = state.reservations.find(r => r.id === reservationId);
                if (reservation) {
                    openCancelReservationModal(reservation);
                }
            });
        });
    }
}

function populateRoomSelect() {
    const select = elements.selects.room;
    if (!select) return;
    
    select.innerHTML = '<option value="">Select a room</option>';
    
    state.rooms
        .filter(room => room.is_available)
        .forEach(room => {
            const option = document.createElement('option');
            option.value = room.id;
            option.textContent = `${room.room_number} - ${room.building} (${room.capacity} seats)`;
            select.appendChild(option);
        });
}

function setupCourseBlocks() {
    const courseSelect = elements.selects.course;
    const yearSelect = elements.selects.year;
    const blockSelect = elements.selects.block;
    
    if (!courseSelect || !yearSelect || !blockSelect) return;
    
    courseSelect.addEventListener('change', (e) => {
        const course = e.target.value;
        yearSelect.disabled = !course;
        blockSelect.disabled = true;
        blockSelect.innerHTML = '<option value="">Select block</option>';
        
        if (course) {
            yearSelect.value = '';
        }
    });
    
    yearSelect.addEventListener('change', (e) => {
        const course = courseSelect.value;
        const year = e.target.value;
        
        if (course && year) {
            const selectedCourse = mockData.courseOptions.find(c => c.value === course);
            if (selectedCourse) {
                const blocks = selectedCourse.blocks[`year${year}`] || [];
                blockSelect.innerHTML = '<option value="">Select block</option>';
                blocks.forEach(block => {
                    const option = document.createElement('option');
                    option.value = block;
                    option.textContent = `Block ${block}`;
                    blockSelect.appendChild(option);
                });
                blockSelect.disabled = false;
            }
        } else {
            blockSelect.disabled = true;
            blockSelect.innerHTML = '<option value="">Select block</option>';
        }
    });
}

// Modal Functions
function openReservationModal(room = null) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    elements.inputs.reservationDate.min = today;
    
    // Reset form
    elements.forms.reservation.reset();
    
    // Populate room select
    populateRoomSelect();
    
    // If a specific room is selected, set it
    if (room) {
        elements.selects.room.value = room.id;
    }
    
    // Update modal title
    const title = document.getElementById('reservation-modal-title');
    if (room) {
        title.textContent = `Reserve Room ${room.room_number}`;
    } else {
        title.textContent = 'Make Reservation';
    }
    
    openModal('reservation');
}

function openEditReservationModal(reservation) {
    // Similar to openReservationModal but pre-filled with reservation data
    // For simplicity, we'll just show a message
    showToast('Edit functionality would be implemented here', 'info');
}

function openCancelReservationModal(reservation) {
    state.reservationToCancel = reservation;
    
    // Update modal content
    elements.cancelRoom.textContent = `Room ${reservation.room.room_number}`;
    elements.cancelTime.textContent = formatDateTime(reservation.date, reservation.start_time, reservation.end_time);
    
    const courseInfo = reservation.course && reservation.year && reservation.block 
        ? `${reservation.course} • Year ${reservation.year} • Block ${reservation.block}`
        : '';
    elements.cancelCourse.textContent = courseInfo ? `📚 ${courseInfo}` : '';
    
    openModal('cancel');
}

function handleReservationSubmit(e) {
    e.preventDefault();
    
    // Basic validation
    const roomId = parseInt(elements.selects.room.value);
    const date = elements.inputs.reservationDate.value;
    const startTime = elements.inputs.startTime.value;
    const endTime = elements.inputs.endTime.value;
    const course = elements.selects.course.value;
    const year = elements.selects.year.value;
    const block = elements.selects.block.value;
    const purpose = elements.selects.purpose.value;
    
    if (!roomId || !date || !startTime || !endTime || !course || !year || !block || !purpose) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    if (startTime >= endTime) {
        showToast('End time must be after start time', 'error');
        return;
    }
    
    // Find the room
    const room = state.rooms.find(r => r.id === roomId);
    if (!room) {
        showToast('Invalid room selected', 'error');
        return;
    }
    
    // Create new reservation
    const newReservation = {
        id: state.reservations.length + 1,
        room_id: roomId,
        date: date,
        start_time: startTime,
        end_time: endTime,
        purpose: purpose,
        course: course,
        year: year,
        block: block,
        status: 'pending',
        admin_notes: '',
        room: room
    };
    
    // Add to state
    state.reservations.push(newReservation);
    
    // Show success message
    showToast('Reservation submitted successfully! Waiting for admin approval.', 'success');
    
    // Close modal
    closeModal('reservation');
    
    // Reload data
    loadReservations();
    loadRooms();
}

function handleFilterSubmit(e) {
    e.preventDefault();
    
    // Get filter values
    state.filterData = {
        date: elements.inputs.filterDate.value,
        start_time: elements.inputs.filterStartTime.value,
        end_time: elements.inputs.filterEndTime.value,
        capacity: parseInt(elements.inputs.filterCapacity.value) || 0
    };
    
    // Apply filters
    loadRooms();
    
    // Show success message
    showToast('Filters applied successfully');
    
    // Close modal
    closeModal('filter');
}

function handlePasswordSubmit(e) {
    e.preventDefault();
    
    const currentPassword = elements.inputs.currentPassword.value;
    const newPassword = elements.inputs.newPassword.value;
    const confirmPassword = elements.inputs.confirmPassword.value;
    
    // Basic validation
    if (!currentPassword || !newPassword || !confirmPassword) {
        showToast('Please fill in all password fields', 'error');
        return;
    }
    
    if (newPassword.length < 6) {
        showToast('New password must be at least 6 characters long', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showToast('New passwords do not match', 'error');
        return;
    }
    
    // In a real app, this would make an API call
    // For demo, just show success
    showToast('Password changed successfully', 'success');
    
    // Reset form
    elements.forms.password.reset();
    
    // Close modal
    closeModal('profile');
}

function handleCancelReservation() {
    if (!state.reservationToCancel) return;
    
    // Update reservation status to cancelled
    const reservationIndex = state.reservations.findIndex(r => r.id === state.reservationToCancel.id);
    if (reservationIndex !== -1) {
        state.reservations[reservationIndex].status = 'cancelled';
    }
    
    showToast('Reservation cancelled successfully', 'success');
    
    // Reload data
    loadReservations();
    loadRooms();
    
    // Close modal
    closeModal('cancel');
    state.reservationToCancel = null;
}

function handleDeleteAllHistory() {
    // Filter out history reservations (completed, cancelled, rejected)
    state.reservations = state.reservations.filter(res => {
        const status = calculateReservationStatus(res);
        return !['completed', 'cancelled', 'rejected'].includes(status);
    });
    
    showToast('All history reservations deleted successfully', 'success');
    
    // Reload data
    loadReservations();
    
    // Close modal
    closeModal('delete-all');
}

function handleClearFilters() {
    state.filterData = {
        date: '',
        start_time: '',
        end_time: '',
        capacity: 0
    };
    
    // Reset form
    elements.inputs.filterDate.value = '';
    elements.inputs.filterStartTime.value = '';
    elements.inputs.filterEndTime.value = '';
    elements.inputs.filterCapacity.value = '';
    
    // Reload rooms
    loadRooms();
    
    // Close modal if open
    closeModal('filter');
    
    showToast('Filters cleared');
}

// Event Listeners Setup
function setupEventListeners() {
    // Modal open buttons
    elements.buttons.calendarBtn?.addEventListener('click', () => openModal('calendar'));
    elements.buttons.profileBtn?.addEventListener('click', () => openModal('profile'));
    elements.buttons.filterBtn?.addEventListener('click', () => openModal('filter'));
    elements.buttons.viewAllBtn?.addEventListener('click', () => openModal('allRooms'));
    elements.buttons.makeReservationBtn?.addEventListener('click', () => openReservationModal());
    elements.buttons.deleteAllHistory?.addEventListener('click', () => openModal('delete-all'));
    
    // FIXED: Add data-modal attributes to all close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
        if (!btn.hasAttribute('data-modal')) {
            // Find which modal this close button belongs to
            const modal = btn.closest('.modal');
            if (modal) {
                const modalId = Object.keys(elements.modals).find(key => elements.modals[key] === modal);
                if (modalId) {
                    btn.setAttribute('data-modal', modalId);
                }
            }
        }
    });
    
    // FIXED: Modal close buttons - ensure they work
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.target.dataset.modal;
            if (modalId) {
                closeModal(modalId);
            } else {
                // If no data-modal attribute, close all modals
                closeAllModals();
            }
        });
    });
    
    // Modal backdrop click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                const modalId = Object.keys(elements.modals).find(key => elements.modals[key] === modal);
                if (modalId) {
                    closeModal(modalId);
                }
            }
        });
    });
    
    // Tab buttons
    elements.tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.dataset.tab;
            
            // Update active tab
            elements.tabButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Show/hide tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tab}-tab`).classList.add('active');
            
            // Update state
            state.currentTab = tab;
        });
    });
    
    // Profile tab buttons
    elements.profileTabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.dataset.tab;
            
            // Update active tab
            elements.profileTabButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Show/hide tab content
            document.querySelectorAll('.profile-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tab}-tab`).classList.add('active');
        });
    });
    
    // Form submissions
    elements.forms.reservation?.addEventListener('submit', handleReservationSubmit);
    elements.forms.filter?.addEventListener('submit', handleFilterSubmit);
    elements.forms.password?.addEventListener('submit', handlePasswordSubmit);
    
    // Action buttons
    elements.buttons.clearFilters?.addEventListener('click', handleClearFilters);
    elements.buttons.clearFiltersBtn?.addEventListener('click', handleClearFilters);
    elements.buttons.confirmCancel?.addEventListener('click', handleCancelReservation);
    elements.buttons.confirmDeleteAll?.addEventListener('click', handleDeleteAllHistory);
    
    // Logout button
    elements.buttons.logoutBtn?.addEventListener('click', () => {
        showToast('Logged out successfully', 'info');
        // Redirect to login page
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    });
    
    // Notification bell
    elements.notificationBell?.addEventListener('click', () => {
        showToast('You have 3 new notifications', 'info');
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Set minimum date for reservation date
    const today = new Date().toISOString().split('T')[0];
    if (elements.inputs.reservationDate) {
        elements.inputs.reservationDate.min = today;
    }
    if (elements.inputs.filterDate) {
        elements.inputs.filterDate.min = today;
    }
    
    // FIXED: Cancel buttons in forms
    document.querySelectorAll('.btn-outline[data-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.target.dataset.modal;
            closeModal(modalId);
        });
    });
}

// Initialize
function init() {
    setupEventListeners();
    setupCourseBlocks();
    loadReservations();
    loadRooms();
    
    // Set initial tab
    document.querySelector('.tab-btn[data-tab="current"]')?.classList.add('active');
    document.getElementById('current-tab')?.classList.add('active');
    
    // Set initial profile tab
    document.querySelector('.profile-tab-btn[data-tab="profile-info"]')?.classList.add('active');
    document.getElementById('profile-info-tab')?.classList.add('active');
    
    // Show welcome message
    setTimeout(() => {
        showToast('Welcome to CICT Instructor Dashboard!');
    }, 1000);
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);