document.addEventListener('DOMContentLoaded', () => {
  let expenses = [];
  let totalAmount = 0;

  const categorySelect = document.getElementById('category-select');
  const amountInput = document.getElementById('amount-input');
  const dateInput = document.getElementById('date-input');
  const addBtn = document.getElementById('add-btn');
  const expenseTableBody = document.getElementById('expense-table-body');
  const totalAmountDisplay = document.getElementById('total-amount');

  addBtn.addEventListener('click', function () {
    const category = categorySelect.value;
    const amount = Number(amountInput.value);
    const date = dateInput.value;

    // Validations
    if (category === "") {
      alert("Please select a category.");
      return;
    }
    if (!amount || amount <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    if (date === "") {
      alert("Please select a date.");
      return;
    }

    const expense = { category, amount, date };
    expenses.push(expense);
    totalAmount += amount;
    totalAmountDisplay.textContent = totalAmount;

    // Create new row in table
    const newRow = expenseTableBody.insertRow();
    const categoryCell = newRow.insertCell();
    const amountCell = newRow.insertCell();
    const dateCell = newRow.insertCell();
    const deleteCell = newRow.insertCell();

    categoryCell.textContent = category;
    amountCell.textContent = amount;
    dateCell.textContent = date;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', function () {
      // Remove from array
      const index = expenses.indexOf(expense);
      if (index !== -1) {
        expenses.splice(index, 1);
      }

      // Update total
      totalAmount -= amount;
      totalAmountDisplay.textContent = totalAmount;

      // Remove row from table
      expenseTableBody.removeChild(newRow);
    });

    deleteCell.appendChild(deleteBtn);

    // Clear inputs
    categorySelect.value = "";
    amountInput.value = "";
    dateInput.value = "";
  });
});
