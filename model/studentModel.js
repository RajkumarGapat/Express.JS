// This file is used to create a model for the student schema.. used in mongooseBasic.js file to fetch data from the database.

import mongoose from "mongoose";
import studentSchema from "../schema/studentSchema.js"; 

const studentModel = mongoose.model("students", studentSchema);

export default studentModel;