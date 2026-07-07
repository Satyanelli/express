const express = require("express")
const app = express()
const port= 3000

app.get('/',(req,res) =>{
    res.send('hello from /  get message route');
})

app.get('/about',(req,res) =>{
    res.send('hello from / about route');
})
 
app.get('/virat',(req,res) =>{
    res.send('hello from / virat route');
})

app.get('/account/:name',(req,res) =>{
    res.send('hello from / ${req.params.name}route');
})




 app.listen(port, ()=>{
console.log('server is running on port ${port}');
 })