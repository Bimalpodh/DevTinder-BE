const express=require("express");

const app=express();
const port=7777;

// This will only handle GET call to /user
app.get("/user/:name/:userId/:password",(req,res)=>{
  console.log(req.params)
  res.send({firstName:"Bimal",lastName:"podh", age:22})
})






app.listen(port,()=>{
  console.log("server is succesfullly listening on port 777....");
  
})