import React from "react";

function App() {

  const handlePayment = async () => {
    // Call your backend to create order
    const res = await fetch("http://localhost:5000/create-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 500 }) // ₹500
    });
    const data = await res.json();

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your key id
      amount: data.amount,
      currency: data.currency,
      name: "Demo Payment",
      description: "Test Transaction",
      order_id: data.id,
      handler: function (response){
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9999999999"
      },
      theme: { color: "#3399cc" }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Razorpay Dummy Payment</h1>
      <button onClick={handlePayment}>Pay ₹500</button>
    </div>
  );
}

export default App;