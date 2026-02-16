let salary = 0;
let expenses = [];

const salaryInput = document.getElementById("salaryInput");
const saveSalaryBtn = document.getElementById("saveSalary");
const addExpenseBtn = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");
const balanceDisplay = document.getElementById("balance");

saveSalaryBtn.addEventListener("click", () => {
  salary = Number(salaryInput.value);
  updateBalance();
});

addExpenseBtn.addEventListener("click", () => {
  const name = document.getElementById("expenseName").value;
  const amount = Number(document.getElementById("expenseAmount").value);

  if (name && amount) {
    expenses.push({ name, amount });
    renderExpenses();
    updateBalance();
  }
});

function renderExpenses() {
  expenseList.innerHTML = "";
  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.textContent = `${exp.name} - R${exp.amount}`;
    expenseList.appendChild(li);
  });
}

function updateBalance() {
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const balance = salary - totalExpenses;
  balanceDisplay.textContent = `R${balance}`;
}
