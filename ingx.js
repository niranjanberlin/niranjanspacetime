document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('generateBtn').addEventListener('click', () => {
  const startDateValue = document.getElementById('startDate').value;
  if (!startDateValue) {
    alert("Please select a start date");
    return;
  }

  const startDate = new Date(startDateValue);
  const intervals = [1, 3, 7, 14, 30];
  let planHTML = `<h3>Review Plan Starting ${startDateValue}</h3><ul>`;

  intervals.forEach(days => {
    let reviewDate = new Date(startDate);
    reviewDate.setDate(startDate.getDate() + days);
    planHTML += `<li>Day ${days}: ${reviewDate.toISOString().split('T')[0]}</li>`;
  });

  planHTML += "</ul>";
  document.getElementById('plan').innerHTML = planHTML;
});
