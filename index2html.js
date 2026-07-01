import express from "express"
import path from "path"
const app = express();

const absPath = path.resolve("html")
const publicPath= path.resolve("public")

app.use(express.static(publicPath));     // This line finds in our file where we have used a static file link or not

app.get("/", (req, resp) => {
    resp.sendFile(absPath+ "/home.html")
}) 

app.get("/login", (req, resp) => {
    resp.sendFile(absPath+ "/login.html")
}) 

app.get("/about", (req, resp) => {
    resp.sendFile(absPath+ "/about.html")
}) 

app.use((req, resp) => {
    resp.status(404).sendFile(absPath+ "/404.html")
})


app.listen(3200)