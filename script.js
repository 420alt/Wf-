'use strict';
// DemoBank - Blue + Yellow + White - Jane Demo - jane.demo - $5,000 - Oct to Dec

const account1 = {
  owner: 'katie christensen',
  movements: [510000, 150000, -200, 500000, -300, -100, 300000, 150000, 200000, -100, 200000],
  senders: [
    ' Yocart',
    'Yocart',
    'Electric',
    'Yocart ',
    ' Water',
    'Internet',
    'Yocart',
    ' Chris ',
    ' Taylor ',
    'Supplies',
    'Yocart',
  ],
  interestRate: 1.2,
  password: 'trust1234',
  movementsDates: [
    '2024-10-02T10:00:00.000Z',
    '2024-10-08T10:00:00.000Z',
    '2024-10-15T10:00:00.000Z',
    '2024-10-22T10:00:00.000Z',
    '2024-10-30T10:00:00.000Z',
    '2024-11-05T10:00:00.000Z',
    '2024-11-12T10:00:00.000Z',
    '2024-11-20T10:00:00.000Z',
    '2024-11-28T10:00:00.000Z',
    '2024-12-05T10:00:00.000Z',
    '2024-12-12T10:00:00.000Z',
  ],
  currency: 'USD', locale: 'en-US',
};
const account2 = {
  owner: 'paul Demo',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  senders: ['Demo Sender','Demo Sender','Demo Pay','Demo Pay','Demo Pay','Demo Pay','Demo Sender','Demo Pay'],
  interestRate: 1.5, password: 'demo000000',
  movementsDates: [
    '2019-11-01T13:15:33.035Z','2019-11-30T09:48:16.867Z','2019-12-25T06:04:23.907Z','2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z','2020-04-10T14:43:26.374Z','2020-06-25T18:49:59.371Z','2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD', locale: 'en-US',
};
const accounts = [account1, account2];

const loginForm = document.getElementById('loginForm');
const inputLoginUsername = document.getElementById('loginUser');
const inputLoginPassword = document.getElementById('loginPass');
const loginMsg = document.getElementById('loginMsg');
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');
const containerApp = document.getElementById('app');
const containerMovements = document.querySelector('.movements');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnSort = document.querySelector('.btn--sort');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const loginNav = document.getElementById('loginNav');

const inputTransferPin = document.querySelector('.form__input--pin');
const transferMsg = document.getElementById('transfer-msg');
const DEMO_PIN = '1234';
const inputTransferAcc = document.querySelector('.form__input--acc');
const inputTransferRouting = document.querySelector('.form__input--routing');


const formatMovementDate = function (date, locale) {
  const calcDaysPassed = (date1, date2) => Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24));
  const daysPassed = calcDaysPassed(new Date(), date);
  if (daysPassed === 0) return 'Today';
  if (daysPassed === 1) return 'Yesterday';
  if (daysPassed <= 7) return `${daysPassed} days ago`;
  return new Intl.DateTimeFormat(locale).format(date);
};
const formatCurren = function (value, locale, currency) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: currency }).format(value.toFixed(2));
};
const displayMovements = function (acc, sort = false) {
  if (!containerMovements) return;
  containerMovements.innerHTML = '';
  const movs = sort ? acc.movements.slice().sort((a, b) => a - b) : acc.movements;
  movs.forEach(function (mov, i) {
    const isDeposit = mov > 0;
    const type = isDeposit ? 'deposit' : 'withdrawal';
    const icon = isDeposit ? '⬆️' : '⬇️';
    const label = isDeposit ? 'Deposit' : 'Debit';
    const date = new Date(acc.movementsDates[i]);
    const displayDate = formatMovementDate(date, acc.locale);
    const sender = acc.senders && acc.senders[i] ? acc.senders[i] : 'Demo Sender';
    const html = `
    <div class="movements__row">
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;background:${isDeposit ? '#0B2A5B' : '#FFC107'};color:#fff;">${icon}</div>
          <div>
            <div class="movements__type movements__type--${type}">${label}</div>
            <div style="font-size:12px;color:#6B7280;margin-top:4px;">${sender}</div>
          </div>
        </div>
        <div class="movements__date">${displayDate}</div>
        <div class="movements__value" style="font-weight:700;color:${isDeposit ? '#0B2A5B' : '#B45309'}">${isDeposit ? '+' : ''}${formatCurren(mov, acc.locale, acc.currency)}</div>
    </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};
const displayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  if (labelBalance) labelBalance.textContent = formatCurren(acc.balance, acc.locale, acc.currency);
};
const usernameCreator = accs => { accs.forEach(acc => { acc.username = acc.owner.toLowerCase().split(' ').map(name => name[0]).join(''); }); };
usernameCreator(accounts);
account1.username = 'katie.chris';
account2.username = 'jdemo';

const calcDisplaySummary = function (acc) {
  const incomes = acc.movements.filter(mov => mov > 0).reduce((acc, mov) => acc + mov, 0);
  if (labelSumIn) labelSumIn.textContent = formatCurren(incomes, acc.locale, acc.currency);
  const outcomes = acc.movements.filter(mov => mov < 0).reduce((acc, mov) => acc + mov, 0);
  if (labelSumOut) labelSumOut.textContent = formatCurren(Math.abs(outcomes), acc.locale, acc.currency);
  const interest = acc.movements.filter(mov => mov > 0).map(mov => (mov * acc.interestRate) / 100).filter(int => int >= 1).reduce((acc, int) => acc + int, 0);
  if (labelSumInterest) labelSumInterest.textContent = formatCurren(interest, acc.locale, acc.currency);
};
const updateUI = function (acc) { displayMovements(acc); displayBalance(acc); calcDisplaySummary(acc); };

let currAccount, timer;
function doLogout(message) {
  if (containerApp) containerApp.classList.remove('show');
  if (loginNav) loginNav.classList.remove('hidden');
  const bar = document.getElementById('logoutBar'); if (bar) bar.remove();
  if (labelWelcome) labelWelcome.textContent = message || 'Log in to get started — Demo';
  if (timer) clearInterval(timer);
}
const startLogOutTim = function () {
  const tick = () => {
    const min = `${Math.floor(time / 60)}`.padStart(2, 0);
    const sec = `${time % 60}`.padStart(2, 0);
    if (labelTimer) labelTimer.textContent = `${min}:${sec}`;
    if (time === 0) { clearInterval(timer); doLogout(' session closed due to inactivity'); }
    time--;
  };
  let time = 300; tick(); const timer = setInterval(tick, 1000); return timer;
};

if (loginForm) loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const user = inputLoginUsername.value.trim().toLowerCase();
  const pass = inputLoginPassword.value.trim();
  currAccount = accounts.find(acc => acc.username === user);
  if (currAccount && currAccount.password === pass) {
    if (loginMsg) loginMsg.textContent = '';
    if (labelWelcome) labelWelcome.textContent = `Welcome back, ${currAccount.owner.split(' ')[0]} (Demo)`;
    if (containerApp) containerApp.classList.add('show');
    if (loginNav) loginNav.classList.add('hidden');
    let logoutBar = document.getElementById('logoutBar');
    if (!logoutBar) {
      logoutBar = document.createElement('div');
      logoutBar.id = 'logoutBar';
      logoutBar.style.cssText = 'background:#D21F2C;color:#fff;padding:12px 20px;display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #FFC107;';
      logoutBar.innerHTML = `<span><b style="color:#FFC107;">WELLSFARGO</b> — ${currAccount.owner} •  Account</span><button id="logoutBtn" style="background:#FFC107;color:#0B2A5B;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:700">Log Out</button>`;
      document.body.insertBefore(logoutBar, document.body.children[1]);
      document.getElementById('logoutBtn').addEventListener('click', () => doLogout());
    }
    if (timer) clearInterval(timer); timer = startLogOutTim();
    const now = new Date(); const options = { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric', weekday: 'short' };
    if (labelDate) labelDate.textContent = new Intl.DateTimeFormat(currAccount.locale, options).format(now);
    inputLoginUsername.value = ''; inputLoginPassword.value = ''; updateUI(currAccount);
  } else {
    if (loginMsg) loginMsg.textContent = 'Wrong demo login — Try Jane Demo (jane.demo / demo1234) or John Demo (jdemo / demo5678)';
  }
});

if (btnTransfer) btnTransfer.addEventListener('click', e => {
  e.preventDefault(); if (!currAccount) return alert('Log in first');
  const amount = +inputTransferAmount.value;
  const pin = inputTransferPin ? inputTransferPin.value.trim() : '';
  const receiverAcc = accounts.find(acc => acc.username === inputTransferTo.value.trim().toLowerCase());
  // NOTE: Account Number + Routing Number are DISPLAY ONLY - not checked

  if (pin !== DEMO_PIN) {
    if (transferMsg) { transferMsg.textContent = '❌ Wrong  PIN '; transferMsg.style.color = '#D21F2C'; }
    if (inputTransferPin) inputTransferPin.value = '';
    return;
  }
  if (!receiverAcc || receiverAcc.username === currAccount.username) {
    if (transferMsg) { transferMsg.textContent = '❌  user not found '; transferMsg.style.color = '#D21F2C'; }
    return;
  }
  if (!amount || amount <= 0) {
    if (transferMsg) { transferMsg.textContent = '❌ Enter an amount'; transferMsg.style.color = '#D21F2C'; }
    return;
  }
  if (currAccount.balance < amount) {
    if (transferMsg) { transferMsg.textContent = '❌ Insufficient  funds'; transferMsg.style.color = '#D21F2C'; }
    return;
  }

  // Success - clear all fields including Acc / Routing
  inputTransferAmount.value = ''; inputTransferTo.value = '';
  if (inputTransferPin) inputTransferPin.value = '';
  if (inputTransferAcc) inputTransferAcc.value = '';
  if (inputTransferRouting) inputTransferRouting.value = '';

  currAccount.movements.push(-amount); receiverAcc.movements.push(amount);
  currAccount.movementsDates.push(new Date().toISOString()); receiverAcc.movementsDates.push(new Date().toISOString());
  if (!currAccount.senders) currAccount.senders = [];
  currAccount.senders.push(`Demo Transfer to ${receiverAcc.owner}`);
  if (!receiverAcc.senders) receiverAcc.senders = [];
  receiverAcc.senders.push(`Demo Transfer from ${currAccount.owner}`);
  updateUI(currAccount); clearInterval(timer); timer = startLogOutTim();
  if (transferMsg) { transferMsg.textContent = `✅  transfer of $${amount.toFixed(2)} to ${receiverAcc.owner} successful!`; transferMsg.style.color = '#137333'; }
});

if (btnLoan) btnLoan.addEventListener('click', function (e) {
  e.preventDefault(); if (!currAccount) return;
  const amount = +inputLoanAmount.value;
  if (amount > 0 && currAccount.movements.some(mov => mov >= amount * 0.1)) {
    setTimeout(function () {
      currAccount.movements.push(amount);
      currAccount.movementsDates.push(new Date().toISOString());
      if (!currAccount.senders) currAccount.senders = [];
      currAccount.senders.push('Demo Loan - DemoBank');
      updateUI(currAccount);
    }, 700);
  }
  inputLoanAmount.value = ''; clearInterval(timer); timer = startLogOutTim();
});

let sorted = false;
if (btnSort) btnSort.addEventListener('click', function (e) {
  e.preventDefault(); if (!currAccount) return; displayMovements(currAccount, !sorted); sorted = !sorted;
});

const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const tab = document.getElementById(`tab-${btn.dataset.tab}`);
    if (tab) tab.classList.add('active');
  });
});

document.querySelectorAll('.billpay-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!currAccount) { alert(': Log in first '); return; }
    const amount = parseFloat(btn.dataset.amount);
    const msg = document.getElementById('billpay-msg');
    if (amount > currAccount.balance) { msg.textContent = ': Insufficient  funds.'; msg.style.color = '#B45309'; return; }
    currAccount.movements.push(-amount);
    currAccount.movementsDates.push(new Date().toISOString());
    if (!currAccount.senders) currAccount.senders = [];
    currAccount.senders.push(' Bill Pay');
    updateUI(currAccount);
    msg.textContent = `Bill: Paid $${amount.toFixed(2)}. New  balance: $${currAccount.balance.toFixed(2)}`;
    msg.style.color = '#137333';
    btn.textContent = 'Paid ✓'; btn.disabled = true;
  });
});

// --- DARK MODE ---
function toggleDarkMode() {
  const isDark = document.body.classList.toggle('dark-mode');
  const btn1 = document.getElementById('darkBtn');
  const btn2 = document.getElementById('darkBtn2');
  const label = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  if (btn1) btn1.textContent = label;
  if (btn2) btn2.textContent = label;
  try { localStorage.setItem('demobank-theme', isDark ? 'dark' : 'light'); } catch(e){}
}
const darkBtn = document.getElementById('darkBtn');
const darkBtn2 = document.getElementById('darkBtn2');
if (darkBtn) darkBtn.addEventListener('click', toggleDarkMode);
if (darkBtn2) darkBtn2.addEventListener('click', toggleDarkMode);
try {
  if (localStorage.getItem('demobank-theme') === 'dark') {
    document.body.classList.add('dark-mode');
    if (darkBtn) darkBtn.textContent = '☀️ Light Mode';
    if (darkBtn2) darkBtn2.textContent = '☀️ Light Mode';
  }
} catch(e){}
