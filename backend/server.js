import dotenv from "dotenv";
dotenv.config({ path: "./config/config.env" });

import express from "express";
import Razorpay from "razorpay";
import app from "./app.js";

// create Razorpay instance here
export const instance = new Razorpay({
    key_id: process.env.RAZORPAY_API_KEY,
    key_secret: process.env.RAZORPAY_API_SECRET,
});

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Server started on port ${port}`));