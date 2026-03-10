const express = require("express")
const router = express.Router()
const db = require('../db/connect')

router.get('/', (req, res) => {
    const sql = "SELECT * FROM students"

    db.query(sql, (err, result) => {
        if(err) {
            return req.status(500).send({
                message: "Database Error",
                error: error
            })
        }

        res.send({
            message: "Data students ditemukan!.",
            data: result
        })
    })
})

router.get('/:id', (req, res) => {
    const id = req.params.id
    const sql = "SELECT * FROM students WHERE id"

    db.query(sql, [id], (error, result) => {
        if(error) {
            return res.status(500).send({
                message: "Database Error",
                error: error
            })
        }

        if(result.length === 0){
            return response.status(404).send({
                message: "ID tidak dapat ditemukan",
                data: null
            })
        }
        response.send({
            message: "ID students ditemukan!.",
            data: result
        })
    })
})

router.post('/', (req, res) => {
    const {nama, kelas, jurusan} = request.body

    const sql = "INSERT INTO students (nama, kelas, jurusan) VALUE (?, ?, ?)"

    db.query(sql, [nama, kelas, jurusan], (error, result) => {
        if(error) {
            return res.status(500).send({
                message: "Database Error",
                error: error
            })
        }

        res.send({
            mesage: "Data students telah dibuat",
            data: {id: result,inserId, nama, kelas, jurusan}
        })
    })
})

router.put('/:id', (req, res) => {
    const id = req.params.id
    const {nama, kelas, jurusan} = request.body
    const sql = "UPDATE students SET nama = ?, kelas = ?, jurusan = ?"

    db.query(sql, [nama, kelas, jurusan], (error, result) => {
        if(error) {
            return res.status(500).send({
                message: "Database Error",
                error: error
            })
        }

        res.send({
            message: "Data students telah diupdate",
            data: {id, nama, kelas, jurusan}
        })
    })
})

router.delete('/:id', (req, res) => {
    const id = req.params.id
    const sql = "DELETE FROM students WHERE id = ?"

    db.query(sql, [id], (error, result) => {
        if(error) {
            return res.status(500).send({
                message: "Database Error",
                error: error
            })
        }
        res.send({
            message: "Data berhasil di Delete"
        })
    })
})

module.exports = router