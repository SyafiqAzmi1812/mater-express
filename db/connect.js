const mysql = require("mysql2")

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'express_learn'
})

db.connect((err) => {
    if (err) {
        console.log('Database gagal connect', err)
        return
    }
    console.log('Database berhasil connect')
})

module.exports = db