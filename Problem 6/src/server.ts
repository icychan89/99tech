import express from "express";
import itemsRouter from "./routes/items";

const app = express();
app.use(express.json());

app.use("/items", itemsRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
