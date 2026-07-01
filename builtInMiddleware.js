import express from "express"
import path from "path"

const app = express()

app.use(express.urlencoded({ extended: false })) // This is built-in middleware,, we use this to get middleware request body
app.use(express.static('public'))  // express.static() is built-in middleware used to serve static files like CSS, JavaScript, images, and HTML.

app.get("/", (re, resp) => {
    const filePath = path.resolve("html/home.html")
    resp.sendFile(filePath)
})

app.get("/login", (req, resp) => {
    resp.send(`<form action="/submit" method="post">
        <input type="text" placeholder="Enter your name" name='name' />
        <input type="text" placeholder="Enter your email" name='email' />
        <button>Submit</button>
    </form>`)
})

app.post("/submit", (req, resp) => {
    console.log("Usere login details are: ", req.body);

    resp.send("<h1>Submit page</h1>")
})

app.get("/users", (req, resp) => {
    resp.send("<h1>Users page</h1>")
})

app.get("/about", (req, resp) => {
    resp.send("<h1>About page</h1>")
})

app.listen(3200)