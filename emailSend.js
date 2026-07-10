import express from "express";
import nodemailer from "nodemailer";

const app = express();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user:"rajkumargapat345@gmail.com",
        pass:"zqdb gmbl rwwv vrya"
    }
})

app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: true }));         // use when you are testing on browser or UI
app.use(express.json());                                    // use this while testing with postman

app.get("/mail", (req, resp) => {
    resp.render("mail");
})

app.post("/submit-email", (req, resp) => {
    console.log(req.body);
    const mailOptions = {
        from: "rajkumargapat345@gmail.com",
        to: "rajkumargapat345@gmail.com",
        subject: req.body.subject,
        text: req.body.mail
    }
    transporter.sendMail(mailOptions, (err, info) => {
        if (err) {
            console.log(err);
            resp.send("Error sending email.");
        } else {
            console.log("Email sent: " + info.response);
            resp.send("Email sent successfully!");
        }
    });
});

app.listen(3200)