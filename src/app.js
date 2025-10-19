const express=require("express");

const app=express();

app.use("/test",(req,res)=>{
  res.send("hello from the server:")
})

app.use("/hello",(req,res)=>{
  res.send("hello from the serve")
})

app.use("/hii",(req,res)=>{
  res.send("hii dear what are you be")
})



app.listen(777,()=>{
  console.log("server is succesfullly listening on port 777....");
  
})