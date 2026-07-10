import express from"express";
import cors from "cors";

const app = express();

app.use(cors());
app.get("/", (req, resp) => {
    resp.send({
        name: "John Doe",
        age: 20,
        email: "johndoe@example.com"
    })
})

app.listen(3200)