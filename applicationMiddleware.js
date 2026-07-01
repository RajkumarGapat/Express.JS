import express from "express"

const app = express();

// Here we are defining the middleware function
// function checkRoute(req, resp, next) {
//     console.log("User is accessing " + req.url + " page");
//      next();
// }

// app.use(checkRoute)

// ----->>>>> or you can pass above whole function in app.use() method as shown in below  ---------->>>>

app.use((req, resp, next) => {
    console.log("User is accessing " + req.url + " page");
     next();
})

app.get("/", (re, resp) => {
    resp.send("Home page")
})

app.get("/users", (re, resp) => {
    resp.send("Users page")
})

app.get("/products", (re, resp) => {
    resp.send("Products page")
})

app.listen(3200)