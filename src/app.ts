import express from "express";
import cors from "cors";
import authRoutes from '../src/routes/authRoutes'
import testRoutes from '../src/routes/testRoutes'
import orderRoutes from '../src/routes/orderRoutes'
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes)
app.use("/api/test",testRoutes);
app.use("/api/orders", orderRoutes)
export default app;