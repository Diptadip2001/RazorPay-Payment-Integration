import { Products } from "./components/Products.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PaymentSuccess } from "./components/PaymentSuccess.jsx";
import ProductsData from "./components/data.js";

export default function App() {
    return (
        <Router>
            <Routes>
                {/* ✅ use path instead of to */}
                <Route path="/" element={<Products products={ProductsData} />} />
                <Route path="/paymentSuccess" element={<PaymentSuccess />} />
            </Routes>
        </Router>
    );
}