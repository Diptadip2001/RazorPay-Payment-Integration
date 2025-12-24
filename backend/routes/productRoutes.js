import express from "express";
import {getKey, paymentVerification, processPayment} from "../controllers/productController.js";

const router = express.Router();
router.post("/payment/process", processPayment);
router.get("/getKey", getKey);
router.post("/paymentVerification", paymentVerification);
router.get("/paymentSuccess", (req, res) => {
    const { reference } = req.query;
    res.send(`<h1>Payment Successful</h1><p>Reference ID: ${reference}</p>`);
});


export default router;