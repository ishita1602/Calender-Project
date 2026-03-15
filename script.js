const calendarEl = document.getElementById('calendar');
const holidaysListEl = document.getElementById('holidays-list');
const allMonthsEl = document.getElementById('all-months');
const yearSelect = document.getElementById('year-select');

// Week starts on Monday, Sat/Sun at the end
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

let currentYear;
let holidayDatesSet = new Set();

function renderCalendar(year, month) {
  const calendarContainer = document.createElement('div');
  calendarContainer.className = 'calendar-month';

  const monthTitle = document.createElement('h3');
  monthTitle.textContent = monthNames[month];
  calendarContainer.appendChild(monthTitle);

  const grid = document.createElement('div');
  grid.className = 'calendar-grid';

  // Render weekdays
  weekdays.forEach((day, idx) => {
    const div = document.createElement('div');
    div.textContent = day;
    div.className = 'weekday';
    if (idx === 5 || idx === 6) div.classList.add('weekend'); // Sat/Sun
    grid.appendChild(div);
  });
  // Get first day of month (0=Sun, 1=Mon,...)
  let firstDay = new Date(year, month, 1).getDay();
  // Adjust so Monday is 0, Sunday is 6
  firstDay = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Render 42 day cells (days + blanks)
  let day = 1;
  for (let i = 0; i < 42; i++) {
    const div = document.createElement('div');
    if (i >= firstDay && day <= daysInMonth) {
      div.textContent = day;
      div.className = 'day';
      let date = new Date(year, month, day);
      let dayIdx = (date.getDay() + 6) % 7;
      if (dayIdx === 5 || dayIdx === 6) div.classList.add('weekend');
      const today = new Date();
      if (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
      ) {
        div.classList.add('today');
      }
      // Highlight holidays
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      if (holidayDatesSet.has(dateStr)) {
        div.classList.add('holiday');
      }
      day++;
    }
    grid.appendChild(div);
  }
  calendarContainer.appendChild(grid);
  return calendarContainer;
}

function populateYearSelector(year) {
  yearSelect.innerHTML = '';
  for (let y = 1900; y <= 2100; y++) {
    const option = document.createElement('option');
    option.value = y;
    option.textContent = y;
    if (y === year) option.selected = true;
    yearSelect.appendChild(option);
  }
}

function renderAllMonths(year) {
  allMonthsEl.innerHTML = '';
  for (let m = 0; m < 12; m++) {
    const monthCal = renderCalendar(year, m);
    allMonthsEl.appendChild(monthCal);
  }
}

function fetchHolidays() {
  fetch('/api/holidays')
    .then(res => res.json())
    .then(holidays => {
      holidaysListEl.innerHTML = '';
      // Convert all holiday dates to YYYY-MM-DD for matching
      holidayDatesSet = new Set(holidays.map(h => h.date.slice(0, 10)));
      holidays.forEach(holiday => {
        const li = document.createElement('li');
        li.textContent = `${holiday.date.slice(0, 10)}: ${holiday.name}`;
        holidaysListEl.appendChild(li);
      });
      // Re-render all months to apply holiday highlights
      renderAllMonths(currentYear);
    });
}

yearSelect.addEventListener('change', () => {
  currentYear = parseInt(yearSelect.value);
  fetchHolidays();
});

// Initial render
const now = new Date();
currentYear = now.getFullYear();
populateYearSelector(currentYear);
renderAllMonths(currentYear);
fetchHolidays(); 