const addBtn = document.getElementById('add-btn');
const descInput = document.getElementById('desc');
const amountInput = document.getElementById('amount');
const dateInput = document.getElementById('date');
const expenseList = document.getElementById('expense-list');
const dayTotal = document.getElementById('day-total');
const monthTotal = document.getElementById('month-total');
const yearTotal = document.getElementById('year-total');

// Load existing data
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveData() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function renderList() {
  expenseList.innerHTML = "";
  expenses.forEach(exp => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${exp.desc}</td>
      <td>₹${exp.amount}</td>
      <td>${exp.date}</td>
    `;
    expenseList.appendChild(row);
  });
  updateTotals();
}

function updateTotals() {
  const today = new Date();
  const thisMonth = today.getMonth();
  const thisYear = today.getFullYear();
  const todayStr = today.toISOString().split("T")[0];

  let daily = 0, monthly = 0, yearly = 0;

  expenses.forEach(exp => {
    const d = new Date(exp.date);
    const expDateStr = d.toISOString().split("T")[0];

    if (expDateStr === todayStr) daily += exp.amount;
    if (d.getMonth() === thisMonth && d.getFullYear() === thisYear) monthly += exp.amount;
    if (d.getFullYear() === thisYear) yearly += exp.amount;
  });

  dayTotal.textContent = daily;
  monthTotal.textContent = monthly;
  yearTotal.textContent = yearly;
}

addBtn.addEventListener('click', () => {
  const desc = descInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;

  if (!desc || !amount || !date) {
    alert("Please fill all fields");
    return;
  }

  expenses.push({ desc, amount, date });
  saveData();
  renderList();

  descInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
});

renderList();
