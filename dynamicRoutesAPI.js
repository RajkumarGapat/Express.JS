import express from "express"
import userData from "./users.json" with  {type: "json"}

const app = express();

app.get("/", (req, resp) => {
    console.log(userData);

    resp.send(userData)
})

app.get("/user/:id", (req, resp) => {
    const id = req.params.id;
    console.log(id);

    let filteredData = userData.find((user) => user.id == id)

    if (!filteredData) {
        return resp.status(404).json({
            message: "User Not Found"
        });
    }
    resp.send(filteredData)
})

app.get("/username/:name", (req, resp) => {
    const name = req.params.name;
    console.log(name);

    let filteredData = userData.filter((user) => user.name.toLowerCase() == name.toLowerCase())
    resp.send(filteredData)
})

app.listen(3200)
