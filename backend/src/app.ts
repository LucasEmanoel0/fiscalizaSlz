import express from "express";
import routerReports from "./routes/reports.routes.js";
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});
app.use("/reports", routerReports);

export default app;