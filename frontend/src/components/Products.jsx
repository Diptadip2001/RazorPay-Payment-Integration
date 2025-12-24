import React from "react";
import "../styles/Products.css";
import axios from "axios";

export function Products({ products }) {
    async function checkoutHandler(price) {
        try {
            // Get Razorpay key
            const { data: keyData } = await axios.get("/api/v1/getKey");
            const { key } = keyData;

            // Create order
            const { data: orderData } = await axios.post("/api/v1/payment/process", {
                amount: price,
            });
            const { order } = orderData;

            // Razorpay options
            const options = {
                key,
                amount: order.amount,
                currency: "INR",
                name: "Diptadip",
                description: "RazorPay Transaction",
                order_id: order.id,
                callback_url: "http://localhost:8000/api/v1/paymentVerification",
                prefill: {
                    name: "Diptadip",
                    email: "diptadipsahamails@gmail.com",
                    contact: "9999999999",
                },
                theme: {
                    color: "#F37254",
                },
            };

            // Use Razorpay checkout script
            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            console.error("Payment error:", err.response?.data || err.message);
        }
    }

    return (
        <div className="products-container">
            {products.map((product) => (
                <div key={product.id} className="product-card">
                    <img src={product.image} alt={product.title} className="product-image" />
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-price">
                        Price <strong>{product.price}</strong>/-
                    </p>
                    <button
                        className="pay-button"
                        onClick={() => checkoutHandler(product.price)}
                    >
                        Pay({product.price})
                    </button>
                </div>
            ))}
        </div>
    );
}