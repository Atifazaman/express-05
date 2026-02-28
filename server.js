const express=require('express')
const app=express()
const port=3000

app.use("/welcome/:username",(req,res)=>{
const username=req.params.username
const role=req.query.role
 res.send(`<h1>Welcome ${username}, your role is ${role}</h1>`);
})

app.listen(port,()=>{
    console.log(`Server is running on https://localhost:${port}`)
})