const express = require('express')
const app = express()
const port = 3000
const auth = require('./middleware/auth')
const db = require('./db/connect')
const StudentsRoute = require('./routes/students.route')

app.use(express.json())
app.use("/service/students", StudentsRoute)

app.post('/auth', auth, (req, res) => {
    res.send({
        'message': 'You are authenticated'
    })
})

app.get("/teachers", (req, res) => {
    res.send("Hello Teachers")
})

app.listen(port, () => {
    console.log(`Server telah dijalankan dengan PORT:${port}`)
})