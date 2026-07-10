import express from "express";
import session from "express-session";

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: "mango",
    resave: false,
    saveUninitialized: true
}));

app.get("/login", (req, resp) => {
    resp.render("login");
})

app.post("/profile", (req, resp) => {
    req.session.data = req.body;
    console.log(req.session.data);
    
    resp.render("profile");
})

app.get("/", (req, resp) => {
    const data = req.session.data;
    console.log("data", data);
    resp.render("home1", { data });
})


app.listen(3200)