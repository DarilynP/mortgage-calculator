function calculateMortgage() {
    const amount = parseFloat(document.getElementById("amount").value);
    const interest = parseFloat(document.getElementById("interest").value);
    const years = parseInt(document.getElementById("years").value);
  
    if (isNaN(amount) || isNaN(interest) || isNaN(years)) {
      document.getElementById("result").innerText = "Please enter valid numbers.";
      return;
    }
  
    const monthlyRate = interest / 100 / 12;
    const totalPayments = years * 12;
  
    // Formula for monthly payment
    const x = Math.pow(1 + monthlyRate, totalPayments);
    const monthly = (amount * x * monthlyRate) / (x - 1);
  
    const total = (monthly * totalPayments).toFixed(2);
    const monthlyPayment = monthly.toFixed(2);
  
    document.getElementById("result").innerHTML = `
      Monthly Payment: <strong>$${monthlyPayment}</strong><br>
      Total Cost: <strong>$${total}</strong>
    `;
  }
  