// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/flipkart').then(() => {
    console.log("I love working for fk");
}).catch((err) => console.log(err))

const student = new mongoose.Schema({
    name: { type: String, required: true },
    class: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, reuired: true }
});

const Student = mongoose.model('Student', student, 'Student');
app.get('/getStudentById', async (req, res) => {
    const id = req.query.id;
    const student = await Student.findById(id);
    res.status(201).json({ message: 'Success', student: student });
});

app.delete('/removeRecord/:name', async (req, res) => {
    const student = await Student.findOneAndDelete({ name: req.params.name });
    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }
    res.json({ message: 'Feedback given' });
});

app.post('/edit/student/:name', async (req, res) => {
    const updatedData = req.body;
    const student = await Student.findOneAndUpdate({ name: req.params.name },
        {
            $set: {
                name: updatedData.name,
                email: updatedData.email,
                class: updatedData.class,
                password: updatedData.password
            }
        }
    );
    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }
});

app.post('/add/student', async (req, res) => {
    const body = req.body;
    console.log()
    const student = await Student.create({
        name: body.name,
        email: body.email,
        password: body.password,
        class: body.class
    });
    res.status(201).json({ msg: "Success", id: student.id });
});

app.get('/students/all', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

app.listen(8000, () => console.log('server'));