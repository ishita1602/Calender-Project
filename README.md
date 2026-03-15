# Calendar Project

A simple calendar web app with weekdays highlighted in blue and a list of holidays below, using Node.js, Express, SQLite, HTML, CSS, and JavaScript.

## MySQL Setup

1. Make sure MySQL is installed and running on your system.
2. Create the database and holidays table, and insert holidays:
   ```bash
   mysql -u root -p < db.sql
   ```
   (Enter your password when prompted)
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. Open your browser at [http://localhost:3000](http://localhost:3000)

The backend now uses MySQL. Update your MySQL credentials in `server.js` if needed.

## Features
- Calendar with weekdays (Mon-Fri) highlighted in blue
- List of holidays fetched from the database

USE calendar_db; 

mysql -u root -p calendar_db < create_holidays_table.sql 

mysql -u root -p calendar_db < holidays_list.sql 



function loadHolidays() {
  fetch('http://localhost:3000/api/holidays')
    .then(response => response.json())
    .then(holidays => {
      const holidaysList = document.getElementById('holidays-list');
      holidaysList.innerHTML = '';
      holidays.forEach(holiday => {
        const li = document.createElement('li');
        li.textContent = `${holiday.date}: ${holiday.name}`;
        holidaysList.appendChild(li);
      });
    })
    .catch(err => {
      console.error('Failed to load holidays:', err);
    });
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function renderCalendar(year) {
  const allMonthsDiv = document.getElementById('all-months');
  allMonthsDiv.innerHTML = '';

  for (let month = 0; month < 12; month++) {
    const monthDiv = document.createElement('div');
    monthDiv.className = 'calendar-month';

    const monthTitle = document.createElement('h3');
    monthTitle.textContent = monthNames[month];
    monthDiv.appendChild(monthTitle);

    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weekdaysRow = document.createElement('div');
    weekdaysRow.className = 'calendar-grid';
    weekdays.forEach(wd => {
      const wdDiv = document.createElement('div');
      wdDiv.className = 'weekday';
      wdDiv.textContent = wd;
      weekdaysRow.appendChild(wdDiv);
    });
    monthDiv.appendChild(weekdaysRow);

    const daysGrid = document.createElement('div');
    daysGrid.className = 'calendar-grid';

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
      const emptyCell = document.createElement('div');
      daysGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayCell = document.createElement('div');
      dayCell.className = 'day';
      dayCell.textContent = day;
      daysGrid.appendChild(dayCell);
    }

    monthDiv.appendChild(daysGrid);
    allMonthsDiv.appendChild(monthDiv);
  }
}

const yearSelect = document.getElementById('year-select');
const currentYear = new Date().getFullYear();
for (let y = currentYear - 5; y <= currentYear + 5; y++) {
  const option = document.createElement('option');
  option.value = y;
  option.textContent = y;
  if (y === currentYear) option.selected = true;
  yearSelect.appendChild(option);
}
yearSelect.addEventListener('change', () => {
  renderCalendar(parseInt(yearSelect.value));
});

window.addEventListener('DOMContentLoaded', () => {
  renderCalendar(parseInt(yearSelect.value));
  loadHolidays && loadHolidays();
});

alert("JS loaded!");