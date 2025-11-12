const express=require("express");

const app=express();
const port=7777;

// This will only handle GET call to /user
app.get("/user",(req,res)=>{
  res.send({firstName:"Bimal",lastName:"podh", age:22})
})

app.delete("/user",(req,res)=>[
  res.send("you are successfully deleted ")
])

app.post("/user",(req,res)=>{
  // logic for save data 
  res.send("Data Successfullly saved to the database ")
})

app.use("/test",(req,res)=>{
  res.send("hello from the server ! Testing only ")
})




app.listen(port,()=>{
  console.log("server is succesfullly listening on port 777....");
  
})


const express = require("express");

const app = express();
const port = 7777;

// This will only handle GET call to /user
// app.get("/user/:name/:userId/:password",(req,res)=>{
//   console.log(req.params)
//   res.send({firstName:"Bimal",lastName:"podh", age:22})
// })

app.use(
  "/user",
  (req, res,next) => {
    // route Handler
    console.log(req.params);
    res.send("Response");
    next();


  },
  (req, res,next) => {
    console.log("the 2nd log is printed");
    res.send("2nd response");
    next();
  },(req, res,next) => {
    console.log("the 2nd log is printed");
    res.send("3nd response");
    // next();
  }
);

app.listen(port, () => {
  console.log("server is succesfullly listening on port 777....");
});
