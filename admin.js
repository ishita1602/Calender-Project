const USERNAME = 'ishitas';
const PASSWORD = 'ishita2244';

const loginForm = document.getElementById('login-form');
const loginView = document.getElementById('login-view');
const holidaysView = document.getElementById('holidays-view');
const loginError = document.getElementById('login-error');
const holidayForm = document.getElementById('holiday-form');
const holidaysList = document.getElementById('holidays-list-admin');

async function fetchAndRenderHolidays() {
  try {
    const res = await fetch('/api/holidays');
    const holidays = await res.json();
    renderHolidays(holidays);
  } catch (e) {
    renderHolidays([]);
  }
}

function renderHolidays(holidays) {
  holidaysList.innerHTML = '';
  holidays.sort((a, b) => a.date.localeCompare(b.date));
  holidays.forEach(holiday => {
    const li = document.createElement('li');
    li.textContent = `${holiday.date.slice(0, 10)}: ${holiday.name}`;
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.style.marginLeft = '12px';
    delBtn.onclick = async () => {
      await fetch('/api/holidays', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: holiday.id })
      });
      fetchAndRenderHolidays();
    };
    li.appendChild(delBtn);
    holidaysList.appendChild(li);
  });
}

// Show holidays list on page load
fetchAndRenderHolidays();

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  if (username === USERNAME && password === PASSWORD) {
    loginView.style.display = 'none';
    holidaysView.style.display = 'block';
    loginError.textContent = '';
    fetchAndRenderHolidays();
  } else {
    loginError.textContent = 'Invalid username or password';
  }
});

holidayForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  let dateInput = document.getElementById('holiday-date').value.trim();
  let [day, month, year] = dateInput.split('-');
  if (!day || !month || !year || day.length !== 2 || month.length !== 2 || year.length !== 4) {
    alert('Please enter the date in DD-MM-YYYY format.');
    return;
  }
  const date = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  const name = document.getElementById('holiday-name').value;
  if (date && name) {
    await fetch('/api/holidays', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, name })
    });
    fetchAndRenderHolidays();
    holidayForm.reset();
  }
}); 