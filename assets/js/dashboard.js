// Dashboard specific scripts and Chart.js wrappers

document.addEventListener('DOMContentLoaded', () => {
  // 1. Check Mock Data availability
  if (!window.ACADEMY_MOCK_DATA) {
    console.error("Mock Data database is not loaded.");
    return;
  }

  const db = window.ACADEMY_MOCK_DATA;

  // 2. Mobile Sidebar Toggler
  initSidebarToggler();

  // 3. Populate dynamic profile values on pages
  populateStudentData(db);

  // 4. Render Dashboard Charts (Attendance & Skills)
  initDashboardCharts(db);

  // 5. Schedule filters logic
  initScheduleFilters(db);

  // 6. Feedback list generation
  initFeedbackTimeline(db);

  // 7. Matches dashboards lists
  initMatchesList(db);

  // 8. Settings handling
  initSettings(db);

  // 9. Logout handler
  initLogout();
});

// Sidebar Toggle
function initSidebarToggler() {
  const toggleBtns = document.querySelectorAll('#sidebar-toggle, .navbar-sidebar-toggle');
  const sidebar = document.querySelector('.dashboard-sidebar');
  if (!toggleBtns.length || !sidebar) return;

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      toggleBtns.forEach(b => {
        const icon = b.querySelector('i');
        if (icon) {
          if (b.classList.contains('navbar-sidebar-toggle')) {
            icon.className = sidebar.classList.contains('active') ? 'bi bi-x-lg fs-4' : 'bi bi-list fs-4';
          } else {
            icon.className = sidebar.classList.contains('active') ? 'bi bi-x-lg' : 'bi bi-grid-fill';
          }
        }
      });
    });
  });
}

// Student Data Injector
function populateStudentData(db) {
  const profile = db.studentProfile;
  
  // Quick Text Injections
  injectText('.student-id-lbl', profile.id);
  injectText('.student-name-lbl', profile.name);
  injectText('.student-role-lbl', profile.playingRole);
  injectText('.student-batch-lbl', profile.batch);
  injectText('.student-program-lbl', profile.program);
  injectText('.student-date-lbl', profile.joiningDate);
  injectText('.student-email-lbl', profile.email);
  injectText('.student-phone-lbl', profile.phone);
  injectText('.student-emergency-lbl', profile.emergencyContact);
  injectText('.student-batting-lbl', profile.battingStyle);
  injectText('.student-bowling-lbl', profile.bowlingStyle);
  injectText('.student-address-lbl', profile.address);

  // Set Profile Avatar
  const avatarImgs = document.querySelectorAll('.student-avatar-img');
  avatarImgs.forEach(img => {
    img.src = profile.avatar;
    img.alt = profile.name;
  });

  // Inject overall attendance stats
  injectText('.attendance-percent-lbl', db.attendance.overallPercentage + '%');
  injectText('.attendance-present-lbl', db.attendance.presentCount);
  injectText('.attendance-absent-lbl', db.attendance.absentCount);
  injectText('.attendance-total-lbl', db.attendance.totalSessions);

  // Skill meters
  db.skills.forEach(skill => {
    const selector = `.progress-bar-${skill.name.toLowerCase().replace(' ', '-')}`;
    const bar = document.querySelector(selector);
    if (bar) {
      bar.style.width = skill.level + '%';
      bar.setAttribute('aria-valuenow', skill.level);
    }
    const valText = document.querySelector(`.progress-val-${skill.name.toLowerCase().replace(' ', '-')}`);
    if (valText) {
      valText.innerText = skill.level + '%';
    }
  });
}

function injectText(selector, text) {
  const el = document.querySelectorAll(selector);
  el.forEach(item => {
    item.innerText = text;
  });
}

// Charts Initialization
let attendanceChartInstance = null;
let skillsChartInstance = null;

function initDashboardCharts(db) {
  // Theme variables for Chart styling
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const labelColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? '#26312a' : '#e2e8f0';

  // 1. Attendance History Chart (Line/Bar)
  const attendanceCtx = document.getElementById('attendanceChart');
  if (attendanceCtx) {
    const data = db.attendance.monthlyBreakdown;
    
    attendanceChartInstance = new Chart(attendanceCtx, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [{
          label: 'Attendance %',
          data: data.data,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.3,
          borderWidth: 3,
          pointBackgroundColor: '#10b981',
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            min: 50,
            max: 100,
            grid: { color: gridColor },
            ticks: { color: labelColor }
          },
          x: {
            grid: { color: gridColor },
            ticks: { color: labelColor }
          }
        }
      }
    });
  }

  // 2. Skills Radar Chart
  const skillsCtx = document.getElementById('skillsRadarChart');
  if (skillsCtx) {
    const labels = db.skills.map(s => s.name);
    const scores = db.skills.map(s => s.level);

    skillsChartInstance = new Chart(skillsCtx, {
      type: 'radar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Current Skill Level',
          data: scores,
          backgroundColor: 'rgba(16, 185, 129, 0.2)',
          borderColor: '#10b981',
          pointBackgroundColor: '#10b981',
          borderWidth: 2,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          r: {
            angleLines: { color: gridColor },
            grid: { color: gridColor },
            pointLabels: {
              color: labelColor,
              font: { family: 'Space Grotesk', size: 11, weight: 'bold' }
            },
            ticks: {
              display: false,
              stepSize: 20
            },
            min: 0,
            max: 100
          }
        }
      }
    });
  }

  // Redraw charts when theme changes
  window.addEventListener('themeChanged', (e) => {
    const dark = e.detail.theme === 'dark';
    const labelClr = dark ? '#cbd5e1' : '#334155';
    const gridClr = dark ? '#26312a' : '#e2e8f0';

    if (attendanceChartInstance) {
      attendanceChartInstance.options.scales.y.grid.color = gridClr;
      attendanceChartInstance.options.scales.y.ticks.color = labelClr;
      attendanceChartInstance.options.scales.x.grid.color = gridClr;
      attendanceChartInstance.options.scales.x.ticks.color = labelClr;
      attendanceChartInstance.update();
    }

    if (skillsChartInstance) {
      skillsChartInstance.options.scales.r.angleLines.color = gridClr;
      skillsChartInstance.options.scales.r.grid.color = gridClr;
      skillsChartInstance.options.scales.r.pointLabels.color = labelClr;
      skillsChartInstance.update();
    }
  });
}

// Timetable filtering
function initScheduleFilters(db) {
  const container = document.getElementById('schedule-list-container');
  if (!container) return;

  const renderSchedule = (list) => {
    container.innerHTML = '';
    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center py-5">
          <i class="bi bi-calendar-x text-muted display-4 mb-3 d-block"></i>
          <p class="text-muted">No scheduled classes found for this filter.</p>
        </div>`;
      return;
    }

    list.forEach(item => {
      const card = document.createElement('div');
      card.className = 'col-lg-6 mb-4';
      card.innerHTML = `
        <div class="event-card h-100 mb-0">
          <div class="event-date-box py-3">
            <span class="event-date-month" style="font-size:0.75rem">${item.day.substring(0,3).toUpperCase()}</span>
            <i class="bi bi-clock mt-2" style="font-size:1.5rem;color:var(--accent-color)"></i>
          </div>
          <div class="event-body py-3 px-4">
            <div class="event-info">
              <span class="badge bg-success-subtle text-success border border-success-subtle mb-2 align-self-start btn-premium-sm" style="font-size:0.65rem">${item.batch}</span>
              <h4 class="event-title mb-1" style="font-size:1.15rem">${item.activity}</h4>
              <div class="event-meta mt-1">
                <span><i class="bi bi-clock-fill"></i> ${item.time}</span>
                <span><i class="bi bi-person-badge-fill"></i> ${item.coach}</span>
              </div>
              <span class="text-muted mt-2" style="font-size:0.8rem"><i class="bi bi-geo-alt-fill text-accent"></i> ${item.ground}</span>
            </div>
            <span class="badge ${item.status === 'Scheduled' ? 'bg-primary' : 'bg-warning'} text-light btn-premium-sm align-self-center mt-2 mt-sm-0">${item.status}</span>
          </div>
        </div>`;
      container.appendChild(card);
    });
  };

  // Initial render
  renderSchedule(db.schedule);

  // Tab Filtering triggers
  const filters = document.querySelectorAll('.schedule-filter');
  filters.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');
      if (filterVal === 'all') {
        renderSchedule(db.schedule);
      } else if (filterVal === 'practice') {
        renderSchedule(db.schedule.filter(s => s.activity.toLowerCase().includes('match')));
      } else {
        renderSchedule(db.schedule.filter(s => s.status.toLowerCase() === filterVal));
      }
    });
  });
}

// Coach Reviews List
function initFeedbackTimeline(db) {
  const container = document.getElementById('feedback-timeline');
  if (!container) return;

  container.innerHTML = '';
  db.feedback.forEach(item => {
    const feedbackBox = document.createElement('div');
    feedbackBox.className = 'card mb-4 border-color';
    feedbackBox.innerHTML = `
      <div class="card-body p-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center mb-3">
          <div>
            <h4 class="mb-0 text-uppercase" style="font-size:1.25rem">${item.category}</h4>
            <span class="text-muted" style="font-size:0.8rem"><i class="bi bi-calendar3"></i> ${item.date} — Coach: <strong>${item.coach}</strong></span>
          </div>
          <div class="text-end bg-success-subtle text-success border border-success-subtle px-3 py-1 rounded mt-2 mt-sm-0">
            <span class="fw-bold" style="font-size:1.1rem">${item.rating}</span><span style="font-size:0.75rem"> / 10</span>
          </div>
        </div>
        <p class="text-secondary mb-4 italic" style="font-size:0.95rem">"${item.comment}"</p>
        
        <h5 class="form-label-premium mb-3">Session Ratings</h5>
        <div class="row g-3">
          <div class="col-sm-6">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="text-muted" style="font-size:0.8rem">Batting</span>
              <span class="fw-bold" style="font-size:0.8rem">${item.skills.batting}%</span>
            </div>
            <div class="performance-progress-bar mt-0" style="height:6px">
              <div class="performance-progress-fill" style="width:${item.skills.batting}%; background-color: var(--primary-color)"></div>
            </div>
          </div>
          <div class="col-sm-6">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="text-muted" style="font-size:0.8rem">Bowling</span>
              <span class="fw-bold" style="font-size:0.8rem">${item.skills.bowling}%</span>
            </div>
            <div class="performance-progress-bar mt-0" style="height:6px">
              <div class="performance-progress-fill" style="width:${item.skills.bowling}%; background-color: var(--accent-color)"></div>
            </div>
          </div>
          <div class="col-sm-6">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="text-muted" style="font-size:0.8rem">Fielding</span>
              <span class="fw-bold" style="font-size:0.8rem">${item.skills.fielding}%</span>
            </div>
            <div class="performance-progress-bar mt-0" style="height:6px">
              <div class="performance-progress-fill" style="width:${item.skills.fielding}%; background-color: var(--primary-color)"></div>
            </div>
          </div>
          <div class="col-sm-6">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <span class="text-muted" style="font-size:0.8rem">Fitness</span>
              <span class="fw-bold" style="font-size:0.8rem">${item.skills.fitness}%</span>
            </div>
            <div class="performance-progress-bar mt-0" style="height:6px">
              <div class="performance-progress-fill" style="width:${item.skills.fitness}%; background-color: var(--accent-color)"></div>
            </div>
          </div>
        </div>
      </div>`;
    container.appendChild(feedbackBox);
  });
}

// Matches dashboard render
function initMatchesList(db) {
  const container = document.getElementById('matches-dashboard-list');
  if (!container) return;

  container.innerHTML = '';
  db.matchesAndTrials.forEach(item => {
    const card = document.createElement('div');
    card.className = 'col-lg-6 mb-4';
    card.innerHTML = `
      <div class="event-card h-100 mb-0">
        <div class="event-date-box py-3">
          <span class="event-date-day">${item.date.split(' ')[0]}</span>
          <span class="event-date-month">${item.date.split(' ')[1]}</span>
          <span class="event-date-badge">${item.type.split(' ')[0]}</span>
        </div>
        <div class="event-body py-3 px-4">
          <div class="event-info">
            <h4 class="event-title mb-1" style="font-size:1.15rem">${item.title}</h4>
            <div class="event-meta mt-1">
              <span><i class="bi bi-clock-fill"></i> ${item.time}</span>
              <span><i class="bi bi-geo-alt-fill"></i> ${item.ground}</span>
            </div>
            <p class="text-muted mt-2 mb-0" style="font-size:0.8rem">${item.extra}</p>
          </div>
          <div class="text-end align-self-center mt-3 mt-sm-0">
            <span class="badge ${item.status === 'Registered' ? 'bg-success' : 'bg-secondary'} text-light d-block mb-2 py-2 px-3">${item.status}</span>
            <a href="#" class="btn btn-premium-outline btn-premium-sm p-1 px-3" style="font-size:0.7rem">Details</a>
          </div>
        </div>
      </div>`;
    container.appendChild(card);
  });
}

// Edit settings handler
function initSettings(db) {
  const form = document.getElementById('profile-settings-form');
  if (!form) return;

  // Pre-fill form fields
  const p = db.studentProfile;
  fillField('input-email', p.email);
  fillField('input-phone', p.phone);
  fillField('input-address', p.address);
  fillField('input-playing-role', p.playingRole);
  fillField('input-batting-style', p.battingStyle);
  fillField('input-bowling-style', p.bowlingStyle);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Save to memory
    p.email = document.getElementById('input-email').value;
    p.phone = document.getElementById('input-phone').value;
    p.address = document.getElementById('input-address').value;
    p.playingRole = document.getElementById('input-playing-role').value;
    p.battingStyle = document.getElementById('input-batting-style').value;
    p.bowlingStyle = document.getElementById('input-bowling-style').value;

    const alertBox = document.getElementById('settings-alert');
    if (alertBox) {
      alertBox.classList.remove('d-none');
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        alertBox.classList.add('d-none');
      }, 3000);
    }
  });
}

function fillField(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

// Logout handler
function initLogout() {
  const btns = document.querySelectorAll('.logout-btn');
  const isPageSubdir = window.location.pathname.includes('/pages/');
  btns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Remove mock session
      localStorage.removeItem('studentSession');
      // Redirect to home page 1 (index.html)
      window.location.href = isPageSubdir ? 'index.html' : 'pages/index.html';
    });
  });
}
