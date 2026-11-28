const express = require("express")
const dotEnv = require('dotenv')
const mongoose = require('mongoose')
const galleryRouter = require("./routes/gallery.routes")

const app = express()
const PORT = 3050

dotEnv.config()

mongoose.connect(process.env.DB_CONNECT, () => {
  console.log('Connected to database.')
})

app.set('view engine', 'ejs')
app.use(express.static(__dirname + '/public'))

// Home Page
app.get('/', (req, res) => {
  res.status(200).render('pages/index')
})

// About Page
app.get('/about', (req, res) => {
  res.render('pages/about')
})

// Gallery Page
app.use('/gallery', galleryRouter)

app.get("/gallery/", (req, res) => {
  Articles.find().sort({ createdAt: -1 })
    .then(result => res.render("pages/gallery", { articles: result }))
    .catch(err => console.log(err))
})

app.listen(PORT || 3060, () => {
  console.log(`Server is now running on port ${PORT}`)
})