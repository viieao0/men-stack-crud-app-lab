const mongoose = require('mongoose')

const dogSchema = new mongoose.Schema({
  name: { type: String, required: true },
  breed: String,
  age: Number,
  isAdopted: Boolean
})

const Dog = mongoose.model('Dog', dogSchema)
module.exports = Dog
