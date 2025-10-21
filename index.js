require('dotenv').config()
console.log("chai aur code");

const express=require('express')
const app=express()
const port=4000
app.get('/',(req,res)=>{
    res.send('Hello world!')
})
app.get('/twitter',(req,res)=>{
    res.send('hiteshdotcom')
})
app.get('/login',(req,res)=>{
    res.send('<h1> please login at chai aur code </h1>')

})
app.get('/youtube',(req,res)=>{
    res.send("<h2>chai aur code</h2>")
})
app.listen(process.env.PORT,()=>{
    console.log(`Example app listening on port ${port}`)
})