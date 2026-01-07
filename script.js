const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

let expenses = [];
let editId = null;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const amount = document.getElementById("amount").value;
  const description = document.getElementById("description").value;
  const category = document.getElementById("category").value;

  if (editId) {
    expenses = expenses.map(exp =>
      exp.id === editId ? { id: editId, amount, description, category } : exp
    );
    editId = null;
  } else {
    expenses.push({
      id: Date.now(),
      amount,
      description,
      category
    });
  }

  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
  form.reset();
});

function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach(exp => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <span>
        ${exp.amount} - ${exp.category} - ${exp.description}
      </span>
      <div>
        <button class="btn btn-sm btn-warning me-2" onclick="editExpense(${exp.id})">
          Edit Expense
        </button>
        <button class="btn btn-sm btn-danger" onclick="deleteExpense(${exp.id})">
          Delete Expense
        </button>
      </div>
    `;

    expenseList.appendChild(li);
  });
}

function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

function editExpense(id) {
  const exp = expenses.find(e => e.id === id);

  document.getElementById("amount").value = exp.amount;
  document.getElementById("description").value = exp.description;
  document.getElementById("category").value = exp.category;

  editId = id;
}
