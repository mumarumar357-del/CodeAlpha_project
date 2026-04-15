const birthDateInput = document.getElementById('birthDate');
const calculateBtn = document.getElementById('calculateBtn');
const result = document.getElementById('result');

birthDateInput.max = new Date().toISOString().split('T')[0];
calculateBtn.addEventListener('click', calculateAge);

function calculateAge() {
  const birthDate = birthDateInput.value;

  if (!birthDate) {
    result.textContent = 'Please select your birth date.';
    return;
  }

  const birth = new Date(`${birthDate}T00:00:00`);
  const today = new Date();

  if (birth > today) {
    result.textContent = 'Birth date cannot be in the future.';
    return;
  }

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months--;
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += previousMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  result.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
}
