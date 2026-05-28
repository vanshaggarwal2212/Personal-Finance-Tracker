
// Load saved transactions
let transactions =
  JSON.parse(localStorage.getItem("data")) || [];

// Load saved goal
let goal =
  parseFloat(localStorage.getItem("goal")) || 0;

// Elements

const form =
  document.getElementById("form");

const list =
  document.getElementById("list");

const incomeEl =
  document.getElementById("income");

const expenseEl =
  document.getElementById("expense");

const balanceEl =
  document.getElementById("balance");

// add new transaction

if(form){

  form.addEventListener("submit", function(e){

    e.preventDefault();

    const desc =
      document.getElementById("desc").value;

    const amount =
      parseFloat(document.getElementById("amount").value);

    const type =
      document.getElementById("type").value;

    // Validation
    if(!desc || isNaN(amount) || amount <= 0){
      alert("Enter valid data");
      return;
    }

    // Transaction object
    const transaction = {
      id: Date.now(),
      desc,
      amount,
      type
    };

    // Add transaction
    transactions.push(transaction);

    // Update UI
    updateUI();

    // isse input clear kiya hai
    form.reset();

    // show success message

    const msg =
      document.getElementById("successMsg");

    if(msg){
      msg.textContent =
        `${type} Added Successfully ✅`;
      msg.style.opacity = "1";

      setTimeout(() => {
        msg.style.opacity = "0";
      }, 2000);
    }
  });
}

//updating code

function updateUI(){

  let income = 0;
  let expense = 0;

  // Clear table
  if(list){
    list.innerHTML = "";
  }

  // Loop transactions
  transactions.forEach(t => {

    // Create row
    if(list){

      const row =
        document.createElement("tr");

      // Store ID
      row.setAttribute("data-id", t.id);

      row.innerHTML = `
        <td>${t.desc}</td>
        <td>₹${t.amount}</td>
        <td>${t.type}</td>
        <td>
          <button onclick="deleteTransaction(${t.id})">🗑️</button>
        </td>`;

      // Row color
      if(t.type === "income"){
        row.style.color = "green";
      } else {
        row.style.color = "red";
      }
      list.appendChild(row);
    }

    // Calculate totals
    if(t.type === "income"){
      income += t.amount;
    } else {
      expense += t.amount;
    }});

  // Update cards
  if(incomeEl){
    incomeEl.textContent = "₹" + income;
  }

  if(expenseEl){
    expenseEl.textContent = "₹" + expense;
  }

  if(balanceEl){
    balanceEl.textContent = "₹" + (income - expense);
  }

  // saving goal

  const saved = income - expense;

  const progress = document.getElementById("progress");

  const savedAmount = document.getElementById("savedAmount");

  const goalText =document.getElementById("goalText");

  // Update goal writing
  if(goalText){
    goalText.textContent = "Goal: ₹" + goal;
  }

  // Update saved amount
  if(savedAmount){
    savedAmount.textContent ="Saved: ₹" + saved;
  }

  // Update progress bar
  if(progress){
    let percent = 0;
    if(goal > 0){
      percent =
        (saved / goal) * 100;
    }

// if per is above 100
    if(percent > 100){
      percent = 100;
    }
// if per negative
    if(percent < 0){
      percent = 0;
    }

    progress.style.width =
      percent + "%";
      const percentText =
  document.getElementById("percentText");

if(percentText){
  percentText.textContent =
    Math.floor(percent) + "% Completed";
}
  }

//Tax calculator

// Monthly balance
const monthlyIncome =
  income - expense;

// Annual income
const annualIncome =
  monthlyIncome * 12;

let tax = 0;

// Indian tax estimation

if(annualIncome <= 300000){

  tax = 0;

}

else if(annualIncome <= 600000){

  tax = annualIncome * 0.05;

}

else if(annualIncome <= 900000){

  tax = annualIncome * 0.10;

}

else if(annualIncome <= 1200000){

  tax = annualIncome * 0.15;

}

else{

  tax = annualIncome * 0.20;

}

const afterTaxIncome =
  annualIncome - tax;

// HTML elements
const taxIncome =
  document.getElementById("taxIncome");

const taxAmount =
  document.getElementById("taxAmount");

const afterTax =
  document.getElementById("afterTax");

// Update UI
if(taxIncome){

  taxIncome.textContent =
    "₹" + annualIncome;

}

if(taxAmount){

  taxAmount.textContent =
    "₹" + Math.floor(tax);

}

if(afterTax){

  afterTax.textContent =
    "₹" + Math.floor(afterTaxIncome);

}

  // Save data
  localStorage.setItem(
    "data",
    JSON.stringify(transactions)
  );

  // Update chart
  updateChart(income, expense);

}

// saving goal code

function saveGoal(){

  const goalInput =
    document.getElementById("goalInput");

  goal =
    parseFloat(goalInput.value);

  // Validation
  if(isNaN(goal) || goal <= 0){

    alert("Enter valid goal");

    return;

  }

  // Save goal
  localStorage.setItem(
    "goal",
    goal
  );

  // Refresh UI
  updateUI();

  // Clear input
  goalInput.value = "";

}

// deleting transaction

function deleteTransaction(id){

  const row = document.querySelector(
    `[data-id="${id}"]`
  );

  // Add animation
  row.classList.add("remove");

  // Wait then delete
  setTimeout(() => {

    transactions =
      transactions.filter(
        t => t.id !== id
      );

    updateUI();

  }, 400);

}

// Everything for chart

let chart;

function updateChart(income, expense){

  const ctx =
    document.getElementById("chart");

  // Skip if chart absent
  if(!ctx) return;

  // Destroy old chart
  if(chart){

    chart.destroy();

  }

  const balance =
    Math.max(
      income - expense,
      0
    );

  // Create chart
  chart = new Chart(ctx, {

    type: "doughnut",

    data: {

      labels: [
        "Balance",
        "Expense"
      ],

      datasets: [{

        data: [
          balance,
          expense
        ],

        backgroundColor: [
          "#22c55e",
          "#ef4444"
        ],

        borderWidth: 0

      }]

    },

    options: {

      cutout: "65%",

      plugins: {

        legend: {

          position: "bottom"

        }

      }

    }

  });

  // Update chart information
  const balanceText =
    document.getElementById("balanceText");

  const expenseText =
    document.getElementById("expenseText");

  if(balanceText){

    balanceText.textContent =
      "₹" + (income - expense);

  }

  if(expenseText){

    expenseText.textContent =
      "₹" + expense;

  }

}

// Password show hide

const togglePassword =
  document.getElementById("togglePassword");

const password =
  document.getElementById("password");

if(togglePassword && password){

  togglePassword.addEventListener(
    "click",
    () => {

      if(password.type === "password"){

        password.type = "text";

        togglePassword.textContent =
          "👁️";

      } else {

        password.type = "password";

        togglePassword.textContent =
          "👁️";

      }

    }
  );

}
// logout ka code

function logout(){

  const confirmLogout =
    confirm(
      "Are you sure you want to logout?"
    );

  if(confirmLogout){

    window.location.href =
      "index.html";

  }

}

// update for UI

updateUI();









let arr = ['samridh','vansh','sourav'];
document.localStorage();






























let arr={vansh,samridh};
document.localStorage(arr);