const expenseForm = document.getElementById("expense-form");
const expenseTableBody = document.querySelector("#expense-table tbody");
const expenseChartCanvas = document.getElementById("expenseChart");

let expenses = [];
let chart;

// Add expense
expenseForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const category = document.getElementById("category").value;
  const amount = parseFloat(document.getElementById("amount").value);

  expenses.push({ category, amount });
  updateTable();
  updateChart();

  expenseForm.reset();
});

// Update table
function updateTable() {
  expenseTableBody.innerHTML = "";
  expenses.forEach((expense, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${expense.category}</td>
      <td>₹${expense.amount.toFixed(2)}</td>
      <td><button class="delete-btn" onclick="deleteExpense(${index})">Delete</button></td>
    `;
    expenseTableBody.appendChild(row);
  });
}

// Delete expense
function deleteExpense(index) {
  expenses.splice(index, 1);
  updateTable();
  updateChart();
}

// Update pie chart
function updateChart() {
  const categoryTotals = {};

  expenses.forEach((expense) => {
    categoryTotals[expense.category] =
      (categoryTotals[expense.category] || 0) + expense.amount;
  });

  const categories = Object.keys(categoryTotals);
  const amounts = Object.values(categoryTotals);

  if (chart) chart.destroy();

  chart = new Chart(expenseChartCanvas, {
    type: "pie",
    data: {
      labels: categories,
      datasets: [
        {
          label: "Expenses",
          data: amounts,
          backgroundColor: [
            "#ff6384",
            "#36a2eb",
            "#ffcd56",
            "#4bc0c0",
            "#9966ff",
            "#ff9f40",
          ],
        },
      ],
    },
  });
}
