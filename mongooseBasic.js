import mongoose from "mongoose"
import express from "express"
import studentModel from "./model/studentModel.js";

const app = express();

app.use(express.json());  //This line is used to parse the incoming request body as JSON.
await mongoose.connect("mongodb://localhost:27017/school").then(() => {                       //In this line we are connection mongoos eto the mongodb db and "school" named database.
    console.log("Connected to MongoDB");
})

app.get("/", async (req, resp) => {

    const studentsData = await studentModel.find({});
    resp.send(studentsData);
})

app.post("/save", async (req, resp) => {
    console.log(req.body);
    const { name, age, email } = req.body;
    if (!req.body || !name || !age || !email) {
        resp.send({
            message: "Invalid data",
            success: false,
            storedInfo: null
        })
        return false;
    }
    const studentsData = await studentModel.create(req.body);

    resp.send({
        message: "Data saved successfully",
        success: true,
        storedInfo: studentsData
    })
})


app.put("/update/:id", async (req, resp) => {
    const id = req.params.id;
    console.log(req.body.id);

    const studentData = await studentModel.findByIdAndUpdate(id, req.body, { new: true });
    resp.send({
        message: "Data updated successfully",
        success: true,
        storedInfo: studentData
    })
})

app.delete("/delete/:id", async (req, resp) => {
    const id = req.params.id;

    const studentData = await studentModel.findByIdAndDelete(id);
    resp.send({
        message: "Data deleted successfully",
        success: true,
        storedInfo: studentData
    })
})

app.listen(3200)

// async function dbConnection() {
//     await mongoose.connect("mongodb://localhost:27017/school");
//     const schema = mongoose.Schema({
//         name: String,
//         age: Number,
//         email: String
//     })

//     const studentsModel = mongoose.model("students", schema); 
//     const result = await studentsModel.find({});
//     console.log(result);  
// }

// dbConnection();