import express from "express"

const app = express();

app.set('view engine', 'ejs');

app.get("/", (req, resp) => {
    resp.render('home', { name: "Rahul Roy", ytChannel: "Now listen to AI", age: 28, department: "IT" })
})

app.listen(3200)