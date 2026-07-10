// In this file we are going to render the data from MongoDB to the front end using EJS template engine

import express from "express";
import { MongoClient, ObjectId } from "mongodb";                       // Importing the MongoClient class from the mongodb package to connect to the MongoDB server

const dbName = "school";                                      // Name of the database in MongoDB     
const url = "mongodb://localhost:27017";                       // URL of the MongoDB server
const client = new MongoClient(url);                                       // Creating a new instance of MongoClient to connect to the MongoDB server

const app = express();                                                         // Creating an instance of express
app.use(express.urlencoded({ extended: true }))                                // Middleware to parse the incoming request body or read html form data
app.use(express.json())                                                        // Middleware to parse the incoming request body in JSON format
app.set("view engine", 'ejs')                                                 // Setting the view engine to EJS

client.connect().then((connection) => {
    const db = connection.db(dbName);                               // Getting the database named "school" from the MongoDB server

    // This route will return the data from MongoDB in JSON format
    app.get("/api", async (req, resp) => {
        const collection = db.collection("students");
        const students = await collection.find({}).toArray();
        resp.send(students);
    })

    // This route will render the data from MongoDB to the front end using EJS template engine
    app.get("/ui", async (req, resp) => {
        const collection = db.collection("students");                                   // Getting the collection named "students" from the database
        const students = await collection.find({}).toArray();                          // Fetching all the documents from the "students" collection and converting them to an array
        resp.render("students", { students });                                          // Rendering the "students" view and passing the students data to it
    })

    app.get("/add", (req, resp) => {
        resp.render("add-student");
    })

    // This route will add a new student to the MongoDB database
    app.post("/add-student", async (req, resp) => {
        //console.log(req.body);

        const collection = db.collection("students");
        const result = await collection.insertOne(req.body);                   // Inserting the new student data into the "students" collection in the MongoDB database
        console.log(result);

        // const students = await collection.find({}).toArray();
        resp.send("Data Saved Successfully");
    })

    app.post("/add-student-api", async (req, resp) => {
        console.log(req.body);
        const { name, age, email } = req.body;
        if (!name || !age || !email) {
            resp.send({ message: "Please provide all the required fields", success: false });
            return false;
        }
        const collection = db.collection("students");
        const result = await collection.insertOne(req.body);
        resp.send({ "message": "Data Saved Successfully", success: true, result: result });
    })

    app.delete("/delete/:id", async (req, resp) => {
        console.log(req.params.id);
        const collection = db.collection("students");
        const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
        if (result) {
            resp.send({ message: "Data Deleted Successfully", success: true, result: result });
        } else {
            resp.send({ message: "Data Deletion Failed", success: false });
        }
    })

    app.get("/ui/delete/:id", async (req, resp) => {
        console.log(req.params.id);
        const collection = db.collection("students");
        const result = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
        if (result) {
            resp.send("Data Deleted Successfully");
        } else {
            resp.send("Data Deletion Failed");
        }
    })

    app.get("/ui/student/:id", async (req, resp) => {
        const id = req.params.id;
        const collection = db.collection("students");
        const result = await collection.findOne({ _id: new ObjectId(req.params.id) });
        console.log(id);
        resp.render("update-student", { result });

    })

    app.get("/student/:id", async (req, resp) => {
        const id = req.params.id;
        const collection = db.collection("students");
        const result = await collection.findOne({ _id: new ObjectId(req.params.id) });
        console.log(id);
        resp.send({
            message: "Data Fetched Successfully",
            success: true,
            result: result
        })
    })

    app.post("/ui/update/:id", (req, resp) => {
        console.log(req.body);
        console.log(req.params.id);
        const collection = db.collection("students");
        const filter = { _id: new ObjectId(req.params.id) };
        const update = { $set: req.body };
        const result = collection.updateOne(filter, update);
        if (result) {
            resp.send("Data Updated Successfully");
        } else {
            resp.send("Data Update Failed");
        }
    })

    app.put("/update/:id", (req, resp) => {
        console.log(req.body);
        console.log(req.params.id);
        const collection = db.collection("students");
        const filter = { _id: new ObjectId(req.params.id) };
        const update = { $set: req.body };
        const result = collection.updateOne(filter, update);
        if (result) {
            resp.send({
                message: "Data Fetched Successfully",
                success: true,
                result: req.body
            })
        } else {
            resp.send({
                message: "Data Update Failed",
                success: false,
                result: null
            });
        }
    })
})

app.listen(3200)