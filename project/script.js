
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");

const addExpense = document.getElementById("addExpense");
const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");
const filterCategory = document.getElementById("filterCategory");

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function displayExpenses() {

    expenseList.innerHTML = "";

    let total = 0;

    let filteredExpenses = expenses.filter(expense => {
        return filterCategory.value === "All" ||
            expense.category === filterCategory.value;
    });

    filteredExpenses.forEach(expense => {

        total += expense.amount;

        let li = document.createElement("li");

        let info = document.createElement("div");
        info.className = "expense-info";

        let name = document.createElement("strong");
        name.textContent = expense.name;

        let category = document.createElement("p");
        category.textContent = expense.category;

        info.appendChild(name);
        info.appendChild(category);

        let right = document.createElement("div");
        right.className = "expense-right";

        let amount = document.createElement("strong");
        amount.textContent = "₹" + expense.amount;

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {

            expenses = expenses.filter(item =>
                item.id !== expense.id
            );

            saveExpenses();
            displayExpenses();
        });

        right.appendChild(amount);
        right.appendChild(deleteBtn);

        li.appendChild(info);
        li.appendChild(right);

        expenseList.appendChild(li);
    });

    totalAmount.textContent = "₹" + total;
}

addExpense.addEventListener("click", () => {

    let name = expenseName.value.trim();
    let amount = Number(expenseAmount.value);

    if (name === "" || expenseAmount.value === "" ||
        !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details!");
        return;
    }

    let newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: expenseCategory.value
    };

    expenses.push(newExpense);

    saveExpenses();

    expenseName.value = "";
    expenseAmount.value = "";

    displayExpenses();
});

filterCategory.addEventListener("change", displayExpenses);

displayExpenses();
