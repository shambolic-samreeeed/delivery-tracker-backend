import express from "express";
import cors from "cors";
import authRoutes from '../src/routes/authRoutes'
import testRoutes from '../src/routes/testRoutes'
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes)
app.use(
"/api/test",
testRoutes
);
export default app;