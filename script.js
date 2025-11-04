//elements
const balance = document.getElementById('balance');
const income = document.getElementById('income');
const expense = document.getElementById('expense');
const transactionList = document.getElementById('transaction-list');
const form =document.getElementById("transaction-form");
const amountInput = document.getElementById('amount');
const descriptionInput = document.getElementById('description');


let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

//update localStorage with the latest data
function updateLocalStorage() { 
  localStorage.setItem('transactions', JSON.stringify(transactions));
}
// added a new transaction
function addTransaction(e) {
  e.preventDefault(); 

  const description = descriptionInput.value.trim();
  console.log(description);
  const amount = +amountInput.value.trim(); // Convert to number
  console.log(amount);
  
  if (description === '' || amount === 0) {
    alert('Please enter a valid description and amount!');
    return;
  }

  const transaction = {
    id: Date.now(), 
    description,
    amount
  };

   transactions.push(transaction);
  updateLocalStorage(); 
  renderTransactions(); 
  form.reset(); 
}

//display all transcition in the list 
function deleteTransaction(id){
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    renderTransactions();
}

function renderTransactions(){
 // Clear current list
  transactionList.innerHTML = '';

  // Loop through transactions and add each to the list
  transactions.forEach(transaction => {
    const sign = transaction.amount > 0 ? '+' : '-';
    const li = document.createElement('li');
    li.classList.add(transaction.amount > 0 ? 'plus' : 'minus');
    li.innerHTML = `
      ${transaction.description} <span>${sign}$${Math.abs(transaction.amount)}</span>
      <button class="delete-btn" onclick="deleteTransaction(${transaction.id})">x</button>
    `;
    transactionList.appendChild(li);
  });

  updateTotals();
}

//calculate and update income, expense, and balance
function updateTotals(){
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
  const incomeTotal = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => acc + item, 0)
    .toFixed(2);
  const expenseTotal = (
    amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) * -1
  ).toFixed(2);

  balance.innerText = `$${total}`;
  income.innerText = `$${incomeTotal}`;
  expense.innerText = `$${expenseTotal}`;
}

form.addEventListener('submit', addTransaction);

renderTransactions();