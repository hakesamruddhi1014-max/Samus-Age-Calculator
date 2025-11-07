// ✅ Smart & Modern Age Calculator JS
// Supports manual typing + calendar, and calculates exact years, months, days.

function calculateAge() {
  const birthVal = document.getElementById('birthDate').value;
  const targetVal = document.getElementById('targetDate').value;
  const resultEl = document.getElementById('result');
  const extraEl = document.getElementById('extra');

  // Validation
  if (!birthVal) {
    resultEl.innerText = "⚠️ Please enter your birth date (or select using calendar).";
    extraEl.classList.remove('visible');
    return;
  }

  const birth = new Date(birthVal);
  const target = targetVal ? new Date(targetVal) : new Date();

  // Invalid checks
  if (isNaN(birth.getTime())) {
    resultEl.innerText = "⚠️ Invalid birth date. Please type YYYY-MM-DD or pick from calendar.";
    extraEl.classList.remove('visible');
    return;
  }
  if (isNaN(target.getTime())) {
    resultEl.innerText = "⚠️ Invalid target date. Please type YYYY-MM-DD or pick from calendar.";
    extraEl.classList.remove('visible');
    return;
  }

  if (target < birth) {
    resultEl.innerText = "⚠️ Target date cannot be before your birth date.";
    extraEl.classList.remove('visible');
    return;
  }

  // --- Age Calculation Logic ---
  let yDiff = target.getFullYear() - birth.getFullYear();
  let mDiff = target.getMonth() - birth.getMonth();
  let dDiff = target.getDate() - birth.getDate();

  if (dDiff < 0) {
    const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate();
    dDiff += prevMonthLastDay;
    mDiff -= 1;
  }

  if (mDiff < 0) {
    mDiff += 12;
    yDiff -= 1;
  }

  resultEl.innerText = `🎉 As of ${target.toLocaleDateString()}, you are ${yDiff} years, ${mDiff} months, and ${dDiff} days old!`;

  // --- Extra Information ---
  const nextBirthday = getNextBirthday(birth, target);
  const daysToNext = daysBetween(target, nextBirthday);
  const totalDays = daysBetween(birth, target);

  extraEl.innerHTML = `
    🌟 Next birthday: ${nextBirthday.toLocaleDateString()} (in ${daysToNext} days)<br>
    📅 Total days lived (approx): ${totalDays} days
  `;
  extraEl.classList.add('visible');
}

// Helper to get days between two dates
function daysBetween(a, b) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.floor((utcB - utcA) / msPerDay);
}

// Get next birthday date
function getNextBirthday(birth, target) {
  const year = target.getFullYear();
  const thisYearBirthday = new Date(year, birth.getMonth(), birth.getDate());
  if (thisYearBirthday > target) return thisYearBirthday;
  return new Date(year + 1, birth.getMonth(), birth.getDate());
}

// Clear form
function resetForm() {
  document.getElementById('birthDate').value = '';
  document.getElementById('birthDate').type = 'text';
  document.getElementById('targetDate').value = '';
  document.getElementById('targetDate').type = 'text';
  document.getElementById('result').innerText = 'Enter birth date and press Calculate ✅';
  const extraEl = document.getElementById('extra');
  extraEl.classList.remove('visible');
  extraEl.innerHTML = '';
}
