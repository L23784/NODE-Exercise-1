import express from 'express';

const app = express();

// GET THE PRODUCTS AND USERS
app.get('/products', (req, res) => {
    res.json({message: 'This is the GET product path'})
})
app.get('/users', (req, res) => {
    res.json({message: 'This is the GET user path'})
})

// POST THE PRODUCTS AND USERS
app.post('/products', (req, res) => {
    res.send({message: 'This is the POST product path'})
})
app.post('/users', (req, res) => {
    res.send({message: 'This is the POST user path'})
})
// PATCH THE PRODUCTS AND USERS
app.patch('/products', (req, res) => {
    res.send({message: 'This is the PATCH product path'})
})
app.patch('/users', (req, res) => {
    res.send({message: 'This is the PATCH user path'})
})
// DELETE THE PRODUCTS AND USERS
app.delete('/products', (req, res) => {
    res.send({message: 'This is the DELETE product path'})
})
app.delete('/users', (req, res) => {
    res.send({message: 'This is the DELETE user path'})
})

app.listen(5050, () => {
    console.log('http://localhost:5050');
});



