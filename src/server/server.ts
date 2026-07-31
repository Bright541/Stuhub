import express from "express";
import userRouter from "./routes/user.routes";

const app = express();

app.use(express.json());

// routes
app.use("/users", userRouter);

app.get("/", (req, res) => {
    res.send("StuHub API layer 🚀");
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});