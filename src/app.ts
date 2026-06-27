import express from "express";
import quoteRouter from "./routes/quote.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Quote Management API",
  });
});

app.use("/api", quoteRouter);
app.use(errorMiddleware);

export default app;
