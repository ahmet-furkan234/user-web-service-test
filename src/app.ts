import "dotenv/config";

import express from "express";
import { initDb } from "./database/db.js";
import { userRouter } from "./controllers/user.controller.js";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/users", userRouter);

const port = Number(process.env.PORT) || 3000;

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialise database", err);
    process.exit(1);
  });
