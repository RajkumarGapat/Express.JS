// Below all are imports of type: commonjs module way
// const express = require("express");
// const { default: home, contact } = require("./pages/home");
// const { default: about } = require("./pages/about");


// Below all are imports of type: module (ES module) way
import express from "express";
import about from "./pages/about.js";
import home, { contact } from "./pages/home.js";


const app = express();

app.get("", (req, resp) => {
    resp.send(home);
});
app.get("/about", (req, resp) => {
    resp.send(about());
});
app.get("/contact", (req, resp) => {
    resp.send(contact());
});

app.listen(3200)