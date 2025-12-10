// Sample Data - Static data for the dashboard
const sampleData = {
    user: {
        name: "John Doe",
        email: "john.doe@cict.edu",
        studentId: "2021-00123",
        department: "Computer Science",
        year: "3",
        block: "2"
    },
    
    schedules: [
        {
            id: 1,
            is_reservation: false,
            course_code: "CS101",
            course_name: "Introduction to Programming",
            course: "Computer Science",
            year: "3",
            block: "2",
            day: "Monday",
            start_time: "09:00",
            end_time: "11:00",
            room: { room_number: "101", building: "Main Building" },
            instructor: { name: "Dr. Smith" },
            reservation_purpose: ""
        },
        {
            id: 2,
            is_reservation: false,
            course_code: "CS201",
            course_name: "Data Structures",
            course: "Computer Science",
            year: "3",
            block: "2",
            day: "Tuesday",
            start_time: "13:00",
            end_time: "15:00",
            room: { room_number: "202", building: "Science Building" },
            instructor: { name: "Prof. Johnson" },
            reservation_purpose: ""
        },
        {
            id: 3,
            is_reservation: true,
            course_code: "",
            course_name: "",
            course: "Computer Science",
            year: "3",
            block: "2",
            day: "Wednesday",
            start_time: "10:00",
            end_time: "12:00",
            reservation_date: new Date().toISOString().split('T')[0],
            room: { room_number: "301", building: "Tech Building" },
            instructor: { name: "Dr. Williams" },
            reservation_purpose: "Group Study Session"
        },
        {
            id: 4,
            is_reservation: false,
            course_code: "CS301",
            course_name: "Algorithms",
            course: "Computer Science",
            year: "3",
            block: "2",
            day: "Thursday",
            start_time: "14:00",
            end_time: "16:00",
            room: { room_number: "105", building: "Main Building" },
            instructor: { name: "Dr. Brown" },
            reservation_purpose: ""
        },
        {
            id: 5,
            is_reservation: true,
            course_code: "",
            course_name: "",
            course: "Computer Science",
            year: "3",
            block: "2",
            day: "Friday",
            start_time: "11:00",
            end_time: "13:00",
            reservation_date: new Date().toISOString().split('T')[0],
            room: { room_number: "203", building: "Science Building" },
            instructor: { name: "Prof. Davis" },
            reservation_purpose: "Project Discussion"
        }
    ],
    
    classrooms: [
        {
            id: 1,
            room_number: "101",
            building: "Main Building",
            capacity: 30,
            type: "lecture",
            equipment: "Projector, Whiteboard",
            is_available: true
        },
        {
            id: 2,
            room_number: "202",
            building: "Science Building",
            capacity: 25,
            type: "laboratory",
            equipment: "Computers, Projector",
            is_available: true
        },
        {
            id: 3,
            room_number: "301",
            building: "Tech Building",
            capacity: 40,
            type: "lecture",
            equipment: "Smart Board, Projector",
            is_available: false
        },
        {
            id: 4,
            room_number: "105",
            building: "Main Building",
            capacity: 35,
            type: "seminar",
            equipment: "Whiteboard, TV",
            is_available: true
        }
    ],
    
    todayReservations: [
        {
            id: 1,
            room_number: "101",
            building: "Main Building",
            date: new Date().toISOString().split('T')[0],
            start_time: "09:00",
            end_time: "11:00",
            purpose: "CS101 Class",
            status: "upcoming"
        },
        {
            id: 2,
            room_number: "203",
            building: "Science Building",
            date: new Date().toISOString().split('T')[0],
            start_time: "11:00",
            end_time: "13:00",
            purpose: "Project Discussion",
            status: "active"
        }
    ]
};

// Utility Functions
function formatTime(time) {
    try {
        const [hours, minutes] = time.split(':');
        const hour = parseInt(hours, 10);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    } catch {
        return time;
    }
}

function formatDate(dateString) {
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

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastIcon = toast.querySelector('.toast-icon');
    const toastMessage = toast.querySelector('.toast-message');
    
    // Set icon based on type
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    // Set background color based on type
    const bgColors = {
        success: 'linear-gradient(to right, #10B981, #059669)',
        error: 'linear-gradient(to right, #EF4444, #DC2626)',
        warning: 'linear-gradient(to right, #F59E0B, #D97706)',
        info: 'linear-gradient(to right, #3B82F6, #2563EB)'
    };
    
    toastIcon.textContent = icons[type] || '✅';
    toastMessage.textContent = message;
    toast.style.background = bgColors[type] || bgColors.success;
    toast.classList.add('active');
    
    // Auto-hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// DOM Elements
const elements = {
    sidebar: document.getElementById('sidebar'),
    menuBtn: document.getElementById('menuBtn'),
    sidebarClose: document.getElementById('sidebarClose'),
    scheduleList: document.getElementById('scheduleList'),
    todayList: document.getElementById('todayList'),
    todayDate: document.getElementById('todayDate'),
    classroomList: document.querySelector('.classroom-list'),
    weeklyViewBtn: document.getElementById('weeklyViewBtn'),
    viewAllClassroomsBtn: document.getElementById('viewAllClassroomsBtn'),
    calendarBtn: document.getElementById('calendarBtn'),
    profileBtn: document.getElementById('profileBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    calendarModal: document.getElementById('calendarModal'),
    profileModal: document.getElementById('profileModal'),
    scheduleDetailModal: document.getElementById('scheduleDetailModal'),
    classroomsModal: document.getElementById('classroomsModal'),
    searchInstructorModal: document.getElementById('searchInstructorModal'),
    modalCloses: document.querySelectorAll('.modal-close'),
    sidebarItems: document.querySelectorAll('.sidebar-item'),
    profileTabs: document.querySelectorAll('.tab-btn'),
    tabContents: document.querySelectorAll('.tab-content'),
    passwordForm: document.getElementById('passwordForm'),
    toastClose: document.querySelector('.toast-close')
};

// Initialize Dashboard
function initDashboard() {
    // Set today's date
    const today = new Date();
    elements.todayDate.textContent = today.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric' 
    });
    
    // Load schedule
    loadSchedule();
    
    // Load today's schedule
    loadTodaySchedule();
    
    // Load classrooms
    loadClassrooms();
    
    // Show welcome toast
    setTimeout(() => {
        showToast('Welcome to Student Dashboard!', 'success');
    }, 1000);
}

// Load Schedule
function loadSchedule() {
    elements.scheduleList.innerHTML = '';
    
    if (sampleData.schedules.length === 0) {
        elements.scheduleList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <div class="empty-state-title">No schedule items found</div>
                <div class="empty-state-desc">Check back later for updates</div>
            </div>
        `;
        return;
    }
    
    sampleData.schedules.forEach(schedule => {
        const scheduleItem = document.createElement('div');
        scheduleItem.className = 'schedule-item';
        scheduleItem.innerHTML = `
            <div class="schedule-header-row">
                <div class="schedule-title">
                    <h4>
                        ${schedule.is_reservation ? '📅 Room Reservation' : `${schedule.course_code} - ${schedule.course_name}`}
                        ${schedule.is_reservation ? `<span style="font-size: 0.875rem; font-weight: normal; color: #6B7280;">(${schedule.reservation_purpose})</span>` : ''}
                    </h4>
                    <p>${schedule.is_reservation ? `Reserved on: ${formatDate(schedule.reservation_date)}` : schedule.course_name}</p>
                    ${schedule.course && schedule.year && schedule.block ? `
                        <div class="course-details">
                            📚 ${schedule.course} • Year ${schedule.year} • Block ${schedule.block}
                        </div>
                    ` : ''}
                </div>
                <div class="schedule-actions">
                    <span class="day-badge ${schedule.day.toLowerCase()}">${schedule.day.toUpperCase()}</span>
                    <button class="btn-view" onclick="viewScheduleDetail(${schedule.id})">View</button>
                </div>
            </div>
            <div class="schedule-details-grid">
                <div class="detail-item">
                    <span>Time:</span> <span>${formatTime(schedule.start_time)} - ${formatTime(schedule.end_time)}</span>
                </div>
                <div class="detail-item">
                    <span>Room:</span> <span>${schedule.room?.room_number || 'Unknown'}</span>
                </div>
                <div class="detail-item">
                    <span>Building:</span> <span>${schedule.room?.building || 'Unknown'}</span>
                </div>
                <div class="detail-item">
                    <span>${schedule.is_reservation ? 'Reserved By:' : 'Instructor:'}</span> 
                    <span>${schedule.instructor?.name || 'Unknown'}</span>
                </div>
            </div>
        `;
        elements.scheduleList.appendChild(scheduleItem);
    });
}

// Load Today's Schedule
function loadTodaySchedule() {
    elements.todayList.innerHTML = '';
    
    if (sampleData.todayReservations.length === 0) {
        elements.todayList.innerHTML = `
            <p class="empty-state" style="padding: 1rem 0; font-size: 0.875rem; color: #6B7280; font-weight: 500;">
                No schedule items today
            </p>
        `;
        return;
    }
    
    sampleData.todayReservations.forEach(reservation => {
        const todayItem = document.createElement('div');
        todayItem.className = 'today-item';
        todayItem.innerHTML = `
            <div class="today-item-header">
                <div class="today-item-title">
                    ${reservation.purpose}
                </div>
                <span class="today-status ${reservation.status}">
                    ${reservation.status === 'active' ? 'ACTIVE NOW' : 'UPCOMING'}
                </span>
            </div>
            <div class="today-time">
                ${formatTime(reservation.start_time)} • ${reservation.room_number}
            </div>
        `;
        elements.todayList.appendChild(todayItem);
    });
}

// Load Classrooms
function loadClassrooms() {
    const classroomList = document.querySelector('.classroom-list');
    classroomList.innerHTML = '';
    
    const availableClassrooms = sampleData.classrooms.filter(room => room.is_available);
    
    if (availableClassrooms.length === 0) {
        classroomList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🏫</div>
                <div class="empty-state-title">No available rooms</div>
                <div class="empty-state-desc">All rooms are currently occupied</div>
            </div>
        `;
        return;
    }
    
    availableClassrooms.slice(0, 2).forEach(classroom => {
        const isCurrentlyOccupied = Math.random() > 0.5; // Simulate random occupancy
        const classroomItem = document.createElement('div');
        classroomItem.className = 'classroom-item';
        classroomItem.innerHTML = `
            <div class="classroom-header">
                <div class="classroom-title">
                    <h4>${classroom.room_number}</h4>
                    <p>${classroom.building}</p>
                </div>
                <span class="status-badge ${isCurrentlyOccupied ? 'occupied' : 'available'}">
                    ${isCurrentlyOccupied ? 'Occupied' : 'Available'}
                </span>
            </div>
            <div class="classroom-details">
                <div class="detail-item">
                    <span>Capacity:</span> <span>${classroom.capacity}</span>
                </div>
                <div class="detail-item">
                    <span>Type:</span> <span style="text-transform: capitalize;">${classroom.type}</span>
                </div>
                ${classroom.equipment ? `
                    <div class="detail-item" style="grid-column: span 2;">
                        <span>Equipment:</span> <span>${classroom.equipment}</span>
                    </div>
                ` : ''}
            </div>
            <div class="reservation-count">
                📅 ${Math.floor(Math.random() * 5)} approved reservations
            </div>
        `;
        classroomList.appendChild(classroomItem);
    });
}

// View Schedule Detail
function viewScheduleDetail(scheduleId) {
    const schedule = sampleData.schedules.find(s => s.id === scheduleId);
    if (!schedule) return;
    
    const modalBody = elements.scheduleDetailModal.querySelector('.modal-body');
    modalBody.innerHTML = `
        <div class="schedule-detail">
            <h3 style="font-weight: 800; color: #1f2937; font-size: 1.5rem; margin-bottom: 0.5rem;">
                ${schedule.is_reservation ? '📅 Room Reservation' : `${schedule.course_code} - ${schedule.course_name}`}
            </h3>
            ${schedule.is_reservation ? `
                <p style="color: #6B7280; font-weight: 500; margin-bottom: 1.5rem;">
                    Purpose: ${schedule.reservation_purpose}
                </p>
            ` : ''}
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1.5rem;">
                <div>
                    <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Day</label>
                    <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600; text-transform: capitalize;">
                        ${schedule.day}
                    </div>
                </div>
                <div>
                    <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Time</label>
                    <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                        ${formatTime(schedule.start_time)} - ${formatTime(schedule.end_time)}
                    </div>
                </div>
                <div>
                    <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Room</label>
                    <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                        ${schedule.room?.room_number || 'Unknown'}
                    </div>
                </div>
                <div>
                    <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Building</label>
                    <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                        ${schedule.room?.building || 'Unknown'}
                    </div>
                </div>
                <div style="grid-column: span 2;">
                    <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">
                        ${schedule.is_reservation ? 'Reserved By:' : 'Instructor:'}
                    </label>
                    <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                        ${schedule.instructor?.name || 'Unknown'}
                    </div>
                </div>
                ${schedule.is_reservation && schedule.reservation_date ? `
                    <div style="grid-column: span 2;">
                        <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Reservation Date</label>
                        <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                            ${formatDate(schedule.reservation_date)}
                        </div>
                    </div>
                ` : ''}
                ${schedule.is_reservation && schedule.course && schedule.year && schedule.block ? `
                    <div style="grid-column: span 2;">
                        <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">For</label>
                        <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                            ${schedule.course} • Year ${schedule.year} • Block ${schedule.block}
                        </div>
                    </div>
                ` : ''}
            </div>
            
            ${schedule.room?.equipment ? `
                <div>
                    <label style="display: block; font-size: 0.75rem; font-weight: 600; color: #1f2937; margin-bottom: 0.5rem;">Room Equipment</label>
                    <div style="padding: 0.75rem; background: linear-gradient(to right, #F9FAFB, rgba(123, 1, 16, 0.05)); border: 1px solid #E5E7EB; border-radius: 0.75rem; color: #1f2937; font-weight: 600;">
                        ${schedule.room.equipment}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    elements.scheduleDetailModal.classList.add('active');
}

// Generate Calendar
function generateCalendar() {
    const calendarBody = document.getElementById('calendarBody');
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
    
    // Generate calendar HTML
    let calendarHTML = `
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
            <!-- Calendar -->
            <div>
                <div style="background: white; border: 1px solid #E5E7EB; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
                        <button class="btn-outline" style="font-size: 0.875rem;">
                            <i class="fas fa-chevron-left"></i> Prev
                        </button>
                        <h3 style="font-size: 1.25rem; font-weight: 800; color: #1f2937;">
                            ${monthNames[currentMonth]} ${currentYear}
                        </h3>
                        <button class="btn-outline" style="font-size: 0.875rem;">
                            Next <i class="fas fa-chevron-right"></i>
                        </button>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.5rem; margin-bottom: 1rem;">
                        ${dayNames.map(day => `
                            <div style="text-align: center; font-weight: 600; color: #6B7280; padding: 0.5rem; background: linear-gradient(to right, #F3F4F6, #E5E7EB); border-radius: 0.5rem;">
                                ${day}
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="calendar-grid">
    `;
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += `<div class="calendar-day"></div>`;
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isToday = date.toDateString() === today.toDateString();
        const hasReservations = Math.random() > 0.7; // Randomly show reservations
        
        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''}">
                <div class="calendar-day-header">
                    <span class="calendar-day-number" style="${date.getDay() === 0 ? 'color: #EF4444;' : date.getDay() === 6 ? 'color: #3B82F6;' : ''}">
                        ${day}
                    </span>
                    ${hasReservations ? `
                        <span class="calendar-reservation-count">${Math.floor(Math.random() * 5) + 1}</span>
                    ` : ''}
                </div>
                <div class="calendar-reservations">
                    ${hasReservations ? `
                        <div class="reservation-indicator" style="background: linear-gradient(to right, rgba(59, 130, 246, 0.1), rgba(59, 130, 246, 0.2)); color: #1D4ED8;">
                            101
                        </div>
                        ${Math.random() > 0.5 ? `
                            <div class="reservation-indicator" style="background: linear-gradient(to right, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.2)); color: #065F46;">
                                202
                            </div>
                        ` : ''}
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
                        Reservations for <span style="color: #7B0110;">${today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </h3>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem; max-height: 300px; overflow-y: auto; padding-right: 0.5rem;">
                        <div style="background: white; border-radius: 0.75rem; padding: 1rem; border: 1px solid #E5E7EB; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                                <div>
                                    <h4 style="font-weight: 800; color: #1f2937;">101 - Main Building</h4>
                                    <p style="font-size: 0.875rem; color: #6B7280; font-weight: 500;">09:00 AM - 11:00 AM</p>
                                </div>
                                <span style="padding: 0.25rem 0.5rem; font-size: 0.75rem; font-weight: 700; border-radius: 9999px; background: linear-gradient(to right, rgba(16, 185, 129, 0.1), rgba(16, 185, 129, 0.2)); color: #065F46; border: 1px solid rgba(16, 185, 129, 0.2);">
                                    approved
                                </span>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                                <p style="font-size: 0.875rem; font-weight: 600; color: #1f2937;">Dr. Smith</p>
                                <p style="font-size: 0.75rem; color: #6B7280; font-weight: 500;">Computer Science • Y3 B2</p>
                                <p style="font-size: 0.875rem; color: #4B5563; font-weight: 500; overflow: hidden; text-overflow: ellipsis;">
                                    CS101 Introduction to Programming
                                </p>
                            </div>
                        </div>
                        
                        <div style="background: white; border-radius: 0.75rem; padding: 1rem; border: 1px solid #E5E7EB; box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem;">
                                <div>
                                    <h4 style="font-weight: 800; color: #1f2937;">203 - Science Building</h4>
                                    <p style="font-size: 0.875rem; color: #6B7280; font-weight: 500;">11:00 AM - 01:00 PM</p>
                                </div>
                                <span style="padding: 0.25rem 0.5rem; font-size: 0.75rem; font-weight: 700; border-radius: 9999px; background: linear-gradient(to right, rgba(251, 191, 36, 0.1), rgba(251, 191, 36, 0.2)); color: #92400E; border: 1px solid rgba(251, 191, 36, 0.2);">
                                    pending
                                </span>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                                <p style="font-size: 0.875rem; font-weight: 600; color: #1f2937;">Prof. Davis</p>
                                <p style="font-size: 0.75rem; color: #6B7280; font-weight: 500;">Computer Science • Y3 B2</p>
                                <p style="font-size: 0.875rem; color: #4B5563; font-weight: 500; overflow: hidden; text-overflow: ellipsis;">
                                    Project Discussion
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    calendarBody.innerHTML = calendarHTML;
}

// LOGOUT FUNCTION - UPDATED TO REDIRECT TO LOGIN.HTML
function handleLogout() {
    
        showToast('Logout successful! Redirecting to login...', 'success');
        
        // Redirect to login.html after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
    }

// Event Listeners
function setupEventListeners() {
    // Sidebar toggle
    elements.menuBtn.addEventListener('click', () => {
        elements.sidebar.classList.toggle('open');
    });
    
    elements.sidebarClose.addEventListener('click', () => {
        elements.sidebar.classList.remove('open');
    });
    
    // Modal close buttons
    elements.modalCloses.forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
    
    // Sidebar item clicks
    elements.sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const action = this.dataset.action;
            elements.sidebar.classList.remove('open');
            
            switch(action) {
                case 'monthly-calendar':
                    generateCalendar();
                    elements.calendarModal.classList.add('active');
                    break;
                case 'weekly-calendar':
                    showToast('Weekly Calendar feature coming soon!', 'info');
                    break;
                case 'search-instructor':
                    showToast('Search by Instructor feature coming soon!', 'info');
                    break;
                case 'search-classroom':
                    showToast('Search by Classroom feature coming soon!', 'info');
                    break;
                case 'study-plan':
                    showToast('Study Plan feature coming soon!', 'info');
                    break;
                case 'view-classrooms':
                    showToast('View All Classrooms feature coming soon!', 'info');
                    break;
            }
        });
    });
    
    // Profile tab switching
    elements.profileTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            // Update active tab
            elements.profileTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            elements.tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === `${tabId}Tab`) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Password form submission
    if (elements.passwordForm) {
        elements.passwordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const currentPassword = document.getElementById('currentPassword').value;
            const newPassword = document.getElementById('newPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (newPassword !== confirmPassword) {
                showToast('New passwords do not match', 'error');
                return;
            }
            
            if (newPassword.length < 6) {
                showToast('New password must be at least 6 characters long', 'error');
                return;
            }
            
            // Simulate password change
            setTimeout(() => {
                showToast('Password changed successfully', 'success');
                elements.profileModal.classList.remove('active');
                this.reset();
            }, 1000);
        });
    }
    
    // Header button actions
    elements.calendarBtn.addEventListener('click', () => {
        generateCalendar();
        elements.calendarModal.classList.add('active');
    });
    
    elements.profileBtn.addEventListener('click', () => {
        elements.profileModal.classList.add('active');
    });
    
    // LOGOUT BUTTON - UPDATED
    elements.logoutBtn.addEventListener('click', handleLogout);
    
    // Quick action buttons
    elements.weeklyViewBtn.addEventListener('click', () => {
        showToast('Weekly Calendar View feature coming soon!', 'info');
    });
    
    elements.viewAllClassroomsBtn.addEventListener('click', () => {
        showToast('View All Classrooms feature coming soon!', 'info');
    });
    
    // Toast close button
    if (elements.toastClose) {
        elements.toastClose.addEventListener('click', function() {
            this.closest('.toast').classList.remove('active');
        });
    }
    
    // Close toast when clicking anywhere
    document.getElementById('toast')?.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
    setupEventListeners();
});