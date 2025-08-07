const amountInput = document.getElementById('amount');
const balanceBtn = document.getElementById('balance');
const depositBtn = document.getElementById('deposit');
const withdrawBtn = document.getElementById('withdraw');


// Closure
function createAccount(initialBalance) {
  let balance = initialBalance;

  function deposit(amount) {
    balance = JSON.parse(localStorage.getItem('balance'));
    balance += amount;
    alert(`You have successfully deposited $${amount}`);
    localStorage.setItem('balance', balance);
    return balance;
  }

  function withdraw(amount) {
    balance = JSON.parse(localStorage.getItem('balance'));
    if (balance >= amount) {
      balance -= amount;
      alert(`You have successfully withdrawn $${amount}`);
      localStorage.setItem('balance', balance);
      return balance;
    }
    else {
      alert(`Insufficient Funds`);
    }
  }

  function getBalance() {
    return balance;
  }

  return {
    deposit,
    withdraw,
    getBalance
  }
}

const initialBalance = 0;
const account = createAccount(initialBalance);

function updateBalance() {
  balanceBtn.textContent = `$${JSON.parse(localStorage.getItem('balance'))}`;
}

updateBalance();

depositBtn.addEventListener('click', function(event) {
  event.preventDefault();

  const amount = parseFloat(amountInput.value);

  if (!isNaN(amount) && amount > 0) {
    balance = account.deposit(amount);
    localStorage.setItem('balance', JSON.stringify(balance))
    updateBalance();
    amountInput.value = '';
  }
})

withdrawBtn.addEventListener('click', function(event) {
  event.preventDefault();

  const amount = parseFloat(amountInput.value);

  if (!isNaN(amount) && amount > 0) {

    balance = account.withdraw(amount);
    updateBalance();
    amountInput.value = '';
  }
})