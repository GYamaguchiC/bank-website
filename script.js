const user = document.querySelector(".login__input--user");
const pin = document.querySelector(".login__input--pin");
const loginButton = document.querySelector(".login__btn");
const main = document.querySelector(".app");
const welcome = document.querySelector(".welcome");
const balanceValue = document.querySelector(".balance__value");
const summaryValuesIn = document.querySelector(".summary__value--in");
const summaryValuesOut = document.querySelector(".summary__value--out");
const movements = document.querySelector(".movements");
const tranferaSelect = document.querySelector(".form__input--to");
const inputAmount = document.querySelector(".form__input--amount");
const transferBtn = document.querySelector(".form__btn--transfer");
const loanStartBtn = document.querySelector(".form__btn--loan");
const loanRequestDiv = document.querySelector(".loan-backgorund");
const loanStartInput = document.querySelector(".form__input--loan-amount");
const loanCancelBtn = document.querySelector(".loan-cancel-bt");
const loanSubmitBtn = document.querySelector(".loan-application-submit");
const loanProcessing = document.querySelector(".loan-processing");
const loanAmountInput = document.querySelector(".loan-amount-input");
const summaryInterest = document.querySelector(".summary__value--interest");
const logOutUser = document.querySelector(".form__input--user");
const logOutPin = document.querySelector(".form__input--pin");
const closeBtn = document.querySelector(".form__btn--close");
const timer = document.querySelector(".timer");

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

function generateUsername(accounts) {
    accounts.forEach(x => {
    let initials = x.owner.split(" ").map(name => name[0]).join("").toLocaleLowerCase();
    x.username = initials;
});
}

generateUsername(accounts);

function calculateBalance(accounts) {
    accounts.forEach(x => {
        x.balance = x.movements.reduce((prev, curr) => prev + curr, 0);
    })
}

calculateBalance(accounts);

function calculateIncome(accounts) {
    accounts.forEach(x => {
        x.income = x.movements.filter((y) => y > 0).reduce((prev, curr) => prev + curr, 0);
    })
}

calculateIncome(accounts);

function calculateOutcome(accounts) {
    accounts.forEach(x => {
        x.outcome = x.movements.filter((y) => y < 0).reduce((prev, curr) => prev + curr, 0);
    })
}

function calculateInterest(accounts) {
    accounts.forEach(x => {
        x.totalInterest  = (x.income * x.interestRate) / 100;
    })
}

let stopTimer;
function timeOut() {
    let time = 5 * 60;
    function logout() {
        let min = Math.trunc(time/60);
        let sec = time % 60;
        let m = min < 10 ? "0" + min : min;
        let s = sec < 10 ? "0" + sec : sec;
        timer.textContent = `${m}:${s}`
        time --;
        if (time == 0) {
            clearInterval(stopTimer);
            main.style.opacity = "0"
        }
    }
    setInterval(logout, 1000);
}

calculateOutcome(accounts)

let userInfo;

function displayTextContents() {
    welcome.textContent = `Welcome, ${userInfo.owner}!`;
    balanceValue.textContent = `${userInfo.balance + userInfo.totalInterest}€`;
    summaryValuesIn.textContent = `${userInfo.income}€`;
    summaryValuesOut.textContent = `${Math.abs(userInfo.outcome)}€`;
    summaryInterest.textContent = `${userInfo.totalInterest}€`;
    displayMovements(userInfo.movements);
}

calculateInterest(accounts);

loginButton.addEventListener("click", function(e){
    e.preventDefault();
    if (user.value == "") {
        user.style.border = "1px red solid";
        return
    }if (pin.value ==""){
        pin.style.border = "1px red solid";
        return
    }
    userInfo = accounts.find((x) => x.username == user.value && x.pin == pin.value);
    if (userInfo) {
        main.style.opacity = "1"
        displayTextContents();
        tranferaSelect.innerHTML = "";
        tranferaSelect.innerHTML = `<option value="select">select</option>`
        accounts.forEach(x => {
            if (x.owner != userInfo.owner) {
                let text = `<option value="${x.username}">${x.username}</option>`;
                tranferaSelect.insertAdjacentHTML("afterbegin", text);
            }
            
        });
        timeOut();
        user.style.border = "none";
        user.value = "";
        pin.style.border = "none";
        pin.value = "";
    }
    

})

function displayMovements(x) {
    movements.innerHTML = "";

    x.forEach((x, y) => {
        let text = (x > 0) ? "deposit" : "withdrawal";
        const html = `<div class="movements__row">
          <div class="movements__type movements__type--${text}">${y+1} ${text}</div>
          <div class="movements__date">3 days ago</div>
          <div class="movements__value">${Math.abs(x)}</div>
        </div>`

        movements.insertAdjacentHTML("afterbegin", html)
    });
}

let recieverAccount;

tranferaSelect.addEventListener("change", function () {
    let recieverUser = tranferaSelect.value;
    recieverAccount = accounts.find((x) => x.username == recieverUser);
    console.log(recieverAccount);
  })

transferBtn.addEventListener("click", function (e) {
e.preventDefault();
if (recieverAccount) {
    if (inputAmount.value <= 0 || inputAmount.value > userInfo.balance) {
        inputAmount.style.border = "red solid 1px";
        return
    }
    recieverAccount.movements.push(Number(inputAmount.value));
    userInfo.movements.push(-Number(inputAmount.value));

    calculateBalance(accounts);
    calculateIncome(accounts);
    calculateOutcome(accounts);
    displayTextContents();
    tranferaSelect.value = "select";
    inputAmount.value = "";
    
}
})

loanStartBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (loanStartInput.value != "" && loanStartInput.value <= userInfo.balance*2) {
        loanRequestDiv.style.display = "flex"
    }else{
        alert("Loan amount is incorrect!")
    }
  })

loanCancelBtn.addEventListener("click", function (e) {
    e.preventDefault();
    loanRequestDiv.style.display = "none"
  })

loanSubmitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (Number(loanStartInput.value) !== Number(loanAmountInput.value)) {
        alert("The amount is invalid.");
    }else{
        loanRequestDiv.style.display = "none";
        loanProcessing.style.display = "flex";
        userInfo.movements.push(Number(loanAmountInput.value));
        calculateBalance(accounts);
        setTimeout(() =>{
            loanProcessing.style.display = "none";
            calculateIncome(accounts);
            displayTextContents();
        }, 5000)
        loanStartInput.value = ''
    }
    
})

closeBtn.addEventListener("click", function (e) {
    e.preventDefault();
    console.log(logOutUser.value)
    console.log(Number(logOutPin.value))
    console.log(userInfo.pin)
    if (logOutUser.value !== userInfo.username || Number(logOutPin.value) !== Number(userInfo.pin)) {
        alert("The username or pin doesn't match.");
    }else{
        main.style.opacity = "0"
    }
    

})
