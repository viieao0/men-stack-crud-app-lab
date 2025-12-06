
// Imports

const express = require("express")
const app = express()
require("dotenv").config()
const mongoose = require("mongoose")
const morgan = require("morgan")
const methodOverride = require("method-override")


// Middleware
app.use(express.static("public")) 
app.use(express.urlencoded({ extended: true })) //   
app.use(methodOverride("_method")) //  PUT و DELETE
app.use(morgan("dev"))  

//view 
app.set("view engine", "ejs")


// Database Connection

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Connected to Database")
  } catch (error) {
    console.error(" Error Occurred:", error)
  }
}
connectToDB()


// Models

const Dog = require("./models/dog")


// Routes


// INDEX 
app.get("/dogs", async (req, res) => {
  try {
    const allDogs = await Dog.find()
    res.render("dogs/index", { dogs: allDogs })
  } catch (error) {
    res.status(500).send("Error fetching dogs")
  }
})

// NEW 
app.get("/dogs/new", (req, res) => {
  res.render("dogs/new")
})

// CREATE 
app.post("/dogs", async (req, res) => {
  try {
    req.body.isAdopted = !!req.body.isAdopted
    const createdDog = await Dog.create(req.body)
    res.redirect("/dogs/" + createdDog._id)
  } catch (error) {
    res.status(500).send("Error creating dog")
  }
})

// SHOW 
app.get("/dogs/:id", async (req, res) => {
  try {
    const foundDog = await Dog.findById(req.params.id)
    res.render("dogs/show", { dog: foundDog })
  } catch (error) {
    res.status(404).send("Dog not found")
  }
})

// EDIT - 
app.get("/dogs/:id/edit", async (req, res) => {
  try {
    const foundDog = await Dog.findById(req.params.id)
    res.render("dogs/edit", { dog: foundDog })
  } catch (error) {
    res.status(404).send("Dog not found")
  }
})

// UPDATE 
app.put("/dogs/:id", async (req, res) => {
  try {
    req.body.isAdopted = !!req.body.isAdopted
    await Dog.findByIdAndUpdate(req.params.id, req.body)
    res.redirect("/dogs/" + req.params.id)
  } catch (error) {
    res.status(500).send("Error updating dog")
  }
})

// DELETE -
app.delete("/dogs/:id", async (req, res) => {
  try {
    await Dog.findByIdAndDelete(req.params.id)
    res.redirect("/dogs")
  } catch (error) {
    res.status(500).send("Error deleting dog")
  }
})

// Server Listen
app.listen(3000, () => {
  console.log(" App is running on port 3000")
})
