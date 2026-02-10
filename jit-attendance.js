// Sample Data
const sampleStudents = [
    { id: 1, name: 'Rahul Sharma', rollNo: 'CSE2101', class: 'btech-cse-1', attendance: 85 },
    { id: 2, name: 'Priya Patel', rollNo: 'CSE2102', class: 'btech-cse-1', attendance: 92 },
    { id: 3, name: 'Amit Kumar', rollNo: 'CSE2103', class: 'btech-cse-1', attendance: 78 },
    { id: 4, name: 'Sneha Singh', rollNo: 'CSE2104', class: 'btech-cse-1', attendance: 88 },
    { id: 5, name: 'Vikram Gupta', rollNo: 'CSE2105', class: 'btech-cse-1', attendance: 95 },
    { id: 6, name: 'Anjali Verma', rollNo: 'CSE2106', class: 'btech-cse-1', attendance: 72 },
    { id: 7, name: 'Rohan Mehta', rollNo: 'CSE2107', class: 'btech-cse-1', attendance: 80 },
    { id: 8, name: 'Pooja Jain', rollNo: 'CSE2108', class: 'btech-cse-1', attendance: 90 },
    { id: 9, name: 'Karan Yadav', rollNo: 'CSE2109', class: 'btech-cse-1', attendance: 68 },
    { id: 10, name: 'Neha Agarwal', rollNo: 'CSE2110', class: 'btech-cse-1', attendance: 87 }
];

const subjects = {
    'btech-cse-1': ['Data Structures', 'Digital Logic', 'Mathematics I', 'Programming in C'],
    'btech-cse-2': ['Algorithms', 'Database Systems', 'Operating Systems', 'Computer Networks'],
    'btech-cse-3': ['Software Engineering', 'Web Development', 'Machine Learning', 'Compiler Design'],
    'btech-cse-4': ['AI', 'Cloud Computing', 'Blockchain', 'Project Management']
};

let currentAttendance = {};
let attendanceRecords = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupEventListeners();
    updateStats();
    displayCurrentDate();
    createCharts();
    loadRecentActivity();
    setTodayDate();
});

// Initialize App
function initializeApp() {
    // Load saved data from localStorage
    const savedRecords = localStorage.getItem('jit_attendance_records');
    if (savedRecords) {
        attendanceRecords = JSON.parse(savedRecords);
    }
    
    // Initialize current date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dateSelect').value = today;
}

// Setup Event Listeners
function setupEventListeners() {
    // Sidebar navigation
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.getAttribute('data-view');
            switchView(view);
        });
    });
    
    // Class selection
    const classSelect = document.getElementById('classSelect');
    classSelect.addEventListener('change', (e) => {
        loadSubjects(e.target.value);
    });
    
    // Load students button
    document.getElementById('loadStudentsBtn').addEventListener('click', loadStudents);
    
    // Quick actions
    document.getElementById('markAllPresentBtn').addEventListener('click', markAllPresent);
    document.getElementById('markAllAbsentBtn').addEventListener('click', markAllAbsent);
    document.getElementById('resetBtn').addEventListener('click', resetAttendance);
    
    // Submit attendance
    document.getElementById('submitAttendanceBtn').addEventListener('click', submitAttendance);
    
    // Apply filter
    document.getElementById('applyFilterBtn').addEventListener('click', applyFilter);
}

// Switch View
function switchView(view) {
    // Update sidebar
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-view="${view}"]`).classList.add('active');
    
    // Update content
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(view).classList.add('active');
    
    // Load specific view data
    if (view === 'view-attendance') {
        loadAttendanceRecords();
    } else if (view === 'reports') {
        loadDefaulters();
    } else if (view === 'students') {
        loadStudentCards();
    }
}

// Display Current Date
function displayCurrentDate() {
    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
}

// Set Today's Date
function setTodayDate() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dateSelect').value = today;
}

// Update Statistics
function updateStats() {
    const totalStudents = sampleStudents.length;
    const presentToday = Math.floor(Math.random() * totalStudents);
    const absentToday = totalStudents - presentToday;
    const avgAttendance = Math.floor(sampleStudents.reduce((sum, s) => sum + s.attendance, 0) / totalStudents);
    
    animateCounter('totalStudents', totalStudents);
    animateCounter('presentToday', presentToday);
    animateCounter('absentToday', absentToday);
    animateCounter('avgAttendance', avgAttendance, '%');
}

// Animate Counter
function animateCounter(elementId, target, suffix = '') {
    const element = document.getElementById(elementId);
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 20);
}

// Load Subjects
function loadSubjects(classValue) {
    const subjectSelect = document.getElementById('subjectSelect');
    subjectSelect.innerHTML = '<option value="">Choose a subject</option>';
    
    if (classValue && subjects[classValue]) {
        subjects[classValue].forEach(subject => {
            const option = document.createElement('option');
            option.value = subject.toLowerCase().replace(/\s+/g, '-');
            option.textContent = subject;
            subjectSelect.appendChild(option);
        });
    }
}

// Load Students
function loadStudents() {
    const classValue = document.getElementById('classSelect').value;
    const subject = document.getElementById('subjectSelect').value;
    const date = document.getElementById('dateSelect').value;
    
    if (!classValue || !subject || !date) {
        showToast('Please select class, subject, and date');
        return;
    }
    
    const studentsList = document.getElementById('studentsList');
    studentsList.innerHTML = '';
    
    const filteredStudents = sampleStudents.filter(s => s.class === classValue);
    
    filteredStudents.forEach(student => {
        const studentItem = document.createElement('div');
        studentItem.className = 'student-item';
        studentItem.innerHTML = `
            <div class="student-info">
                <div class="student-avatar">${student.name.charAt(0)}</div>
                <div class="student-details">
                    <h4>${student.name}</h4>
                    <p>Roll No: ${student.rollNo} | Current Attendance: ${student.attendance}%</p>
                </div>
            </div>
            <div class="attendance-toggle">
                <div class="toggle-btn present" data-id="${student.id}" data-status="present">Present</div>
                <div class="toggle-btn absent" data-id="${student.id}" data-status="absent">Absent</div>
            </div>
        `;
        
        studentsList.appendChild(studentItem);
    });
    
    // Add event listeners to toggle buttons
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const status = e.target.getAttribute('data-status');
            toggleAttendance(id, status, e.target);
        });
    });
    
    currentAttendance = {};
    showToast('Students loaded successfully');
}

// Toggle Attendance
function toggleAttendance(studentId, status, clickedBtn) {
    const parentDiv = clickedBtn.parentElement;
    const buttons = parentDiv.querySelectorAll('.toggle-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    clickedBtn.classList.add('active');
    
    currentAttendance[studentId] = status;
}

// Mark All Present
function markAllPresent() {
    document.querySelectorAll('.toggle-btn.present').forEach(btn => {
        btn.click();
    });
    showToast('All students marked present');
}

// Mark All Absent
function markAllAbsent() {
    document.querySelectorAll('.toggle-btn.absent').forEach(btn => {
        btn.click();
    });
    showToast('All students marked absent');
}

// Reset Attendance
function resetAttendance() {
    document.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    currentAttendance = {};
    showToast('Attendance reset');
}

// Submit Attendance
function submitAttendance() {
    const classValue = document.getElementById('classSelect').value;
    const subject = document.getElementById('subjectSelect').value;
    const date = document.getElementById('dateSelect').value;
    
    if (Object.keys(currentAttendance).length === 0) {
        showToast('Please mark attendance for students');
        return;
    }
    
    // Save attendance records
    Object.keys(currentAttendance).forEach(studentId => {
        const student = sampleStudents.find(s => s.id == studentId);
        const record = {
            studentId,
            studentName: student.name,
            rollNo: student.rollNo,
            class: classValue,
            subject,
            date,
            status: currentAttendance[studentId],
            timestamp: new Date().toISOString()
        };
        attendanceRecords.push(record);
    });
    
    // Save to localStorage
    localStorage.setItem('jit_attendance_records', JSON.stringify(attendanceRecords));
    
    showToast('Attendance submitted successfully!');
    
    // Reset form
    setTimeout(() => {
        document.getElementById('studentsList').innerHTML = '';
        currentAttendance = {};
        document.getElementById('classSelect').value = '';
        document.getElementById('subjectSelect').value = '';
    }, 1500);
}

// Load Attendance Records
function loadAttendanceRecords() {
    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    if (attendanceRecords.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem;">No records found</td></tr>';
        return;
    }
    
    attendanceRecords.slice(-20).reverse().forEach(record => {
        const student = sampleStudents.find(s => s.id == record.studentId);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${record.rollNo}</td>
            <td>${record.studentName}</td>
            <td>${record.class.toUpperCase()}</td>
            <td>${record.subject}</td>
            <td>${new Date(record.date).toLocaleDateString()}</td>
            <td><span class="status-badge ${record.status}">${record.status.toUpperCase()}</span></td>
            <td>${student ? student.attendance : 'N/A'}%</td>
        `;
        tbody.appendChild(tr);
    });
}

// Apply Filter
function applyFilter() {
    const searchTerm = document.getElementById('searchStudent').value.toLowerCase();
    const filterClass = document.getElementById('filterClass').value;
    const dateFrom = document.getElementById('filterDateFrom').value;
    const dateTo = document.getElementById('filterDateTo').value;
    
    let filtered = attendanceRecords;
    
    if (searchTerm) {
        filtered = filtered.filter(r => 
            r.studentName.toLowerCase().includes(searchTerm) || 
            r.rollNo.toLowerCase().includes(searchTerm)
        );
    }
    
    if (filterClass) {
        filtered = filtered.filter(r => r.class === filterClass);
    }
    
    if (dateFrom) {
        filtered = filtered.filter(r => new Date(r.date) >= new Date(dateFrom));
    }
    
    if (dateTo) {
        filtered = filtered.filter(r => new Date(r.date) <= new Date(dateTo));
    }
    
    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem;">No matching records found</td></tr>';
        return;
    }
    
    filtered.forEach(record => {
        const student = sampleStudents.find(s => s.id == record.studentId);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${record.rollNo}</td>
            <td>${record.studentName}</td>
            <td>${record.class.toUpperCase()}</td>
            <td>${record.subject}</td>
            <td>${new Date(record.date).toLocaleDateString()}</td>
            <td><span class="status-badge ${record.status}">${record.status.toUpperCase()}</span></td>
            <td>${student ? student.attendance : 'N/A'}%</td>
        `;
        tbody.appendChild(tr);
    });
    
    showToast(`Found ${filtered.length} records`);
}

// Load Defaulters
function loadDefaulters() {
    const defaultersList = document.getElementById('defaultersList');
    defaultersList.innerHTML = '';
    
    const defaulters = sampleStudents.filter(s => s.attendance < 75);
    
    if (defaulters.length === 0) {
        defaultersList.innerHTML = '<p style="text-align: center; color: #10b981; padding: 2rem;">No students below 75% attendance! 🎉</p>';
        return;
    }
    
    defaulters.forEach(student => {
        const item = document.createElement('div');
        item.className = 'defaulter-item';
        item.innerHTML = `
            <div class="defaulter-info">
                <h4>${student.name}</h4>
                <p>Roll No: ${student.rollNo} | Class: ${student.class.toUpperCase()}</p>
            </div>
            <div class="attendance-percent">${student.attendance}%</div>
        `;
        defaultersList.appendChild(item);
    });
}

// Load Student Cards
function loadStudentCards() {
    const studentsGrid = document.getElementById('studentsGrid');
    studentsGrid.innerHTML = '';
    
    sampleStudents.forEach(student => {
        const card = document.createElement('div');
        card.className = 'student-card';
        card.innerHTML = `
            <div class="student-avatar">${student.name.charAt(0)}</div>
            <h3>${student.name}</h3>
            <p class="roll-number">${student.rollNo}</p>
            <p>${student.class.toUpperCase()}</p>
            <div class="attendance-info">
                <div class="info-item">
                    <span>Attendance</span>
                    <strong>${student.attendance}%</strong>
                </div>
                <div class="info-item">
                    <span>Status</span>
                    <strong style="color: ${student.attendance >= 75 ? '#10b981' : '#ef4444'}">
                        ${student.attendance >= 75 ? '✓' : '✗'}
                    </strong>
                </div>
            </div>
        `;
        studentsGrid.appendChild(card);
    });
}

// Load Recent Activity
function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    const activities = [
        { text: 'Attendance marked for B.Tech CSE Year 1', time: '2 hours ago' },
        { text: 'Report generated for December 2024', time: '5 hours ago' },
        { text: 'New student registered: Ravi Sharma', time: '1 day ago' },
        { text: 'Attendance marked for B.Tech EE Year 2', time: '1 day ago' },
        { text: 'Monthly report sent to administration', time: '2 days ago' }
    ];
    
    activities.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div>
                <div>${activity.text}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        activityList.appendChild(item);
    });
}

// Create Charts
function createCharts() {
    // Check if Chart.js is available
    if (typeof Chart === 'undefined') {
        console.warn('Chart.js not loaded. Using simple placeholders.');
        createSimpleCharts();
        return;
    }
    
    // Weekly Chart
    const weeklyCtx = document.getElementById('weeklyChart');
    if (weeklyCtx) {
        new Chart(weeklyCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                datasets: [{
                    label: 'Attendance %',
                    data: [85, 88, 82, 90, 87, 84],
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
    
    // Department Chart
    const deptCtx = document.getElementById('departmentChart');
    if (deptCtx) {
        new Chart(deptCtx, {
            type: 'doughnut',
            data: {
                labels: ['CSE', 'EE', 'ME', 'CE'],
                datasets: [{
                    data: [120, 60, 60, 60],
                    backgroundColor: ['#667eea', '#f5576c', '#00f2fe', '#38f9d7']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

// Create Simple Charts (fallback)
function createSimpleCharts() {
    const weeklyChart = document.getElementById('weeklyChart');
    const departmentChart = document.getElementById('departmentChart');
    
    if (weeklyChart) {
        weeklyChart.style.display = 'flex';
        weeklyChart.style.alignItems = 'center';
        weeklyChart.style.justifyContent = 'center';
        weeklyChart.innerHTML = '<p style="color: #64748b;">Weekly attendance trend visualization</p>';
    }
    
    if (departmentChart) {
        departmentChart.style.display = 'flex';
        departmentChart.style.alignItems = 'center';
        departmentChart.style.justifyContent = 'center';
        departmentChart.innerHTML = '<p style="color: #64748b;">Department distribution visualization</p>';
    }
}

// Show Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Auto-save functionality
setInterval(() => {
    if (Object.keys(currentAttendance).length > 0) {
        localStorage.setItem('jit_attendance_draft', JSON.stringify(currentAttendance));
    }
}, 30000);
