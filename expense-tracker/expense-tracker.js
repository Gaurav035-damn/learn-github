const addExpense = document.getElementById("add-expense");
const expenseBody = document.getElementById("expense-body");
const expenseRowTemplate = document.getElementById("expense-row-template");
const totalAmountEl = document.getElementById("total-amount");
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}
function updateTotal() {
const total = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
totalAmountEl.innerHTML = `<strong>₹${total.toLocaleString("en-IN")}</strong>`;
}
function renderExpenseRow(expense) {
    const row = expenseRowTemplate.content.cloneNode(true);
    row.querySelector(".cell-date").textContent = expense.date;
    row.querySelector(".cell-description").textContent = expense.description;
    row.querySelector(".cell-category").textContent = expense.category;
    row.querySelector(".cell-amount").textContent = `₹${expense.amount}`;
    row.querySelector(".cell-reason").textContent = expense.reason;

    const tr = row.querySelector("tr");
    row.querySelector(".delete-btn").addEventListener("click", () => {
        tr.remove();
        expenses = expenses.filter((item) => item.id !== expense.id);
        saveExpenses();
        updateTotal();
    });
    expenseBody.appendChild(row);
}
expenses.forEach((expense) => renderExpenseRow(expense));
updateTotal();
addExpense.addEventListener("click", () => {
    const descriptionInput = document.getElementById("description");
    const amountInput = document.getElementById("amount");
    const categorySelect = document.getElementById("category");
    const reasonInput = document.getElementById("reason");
    const dateInput = document.getElementById("date");
    const description = descriptionInput.value.trim();
    const amount = amountInput.value.trim();
    const category = categorySelect.options[categorySelect.selectedIndex].text;
    const reason = reasonInput.value.trim();
    const date = dateInput.value;
    if (amount === "" || isNaN(Number(amount))) {
        alert("Amount must be a valid number.");
        return;
    }
    const newExpense = {
        id: Date.now(),
        date,
        description,
        category,
        amount: Number(amount),
        reason
    };
    expenses.push(newExpense);
    saveExpenses();
    renderExpenseRow(newExpense);
    updateTotal();

    descriptionInput.value = "";
    amountInput.value = "";
    reasonInput.value = "";
    dateInput.value = "";
});
