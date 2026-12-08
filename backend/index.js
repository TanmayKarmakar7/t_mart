import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import orderRoutes from './routes/order.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import analyticsRoutes from './routes/analytics.routes.js';

const app = express()
const PORT = process.env.PORT || 8000;

app.use(cors({
    origin: [process.env.FRONTEND_URL, 'http://localhost:5173'],
    credentials: true
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/analytics', analyticsRoutes);


app.get('/', (req, res) => {
    res.status(200).send({
        message: 'Server is running!'
    })
})


app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port: ${PORT}`);
});
