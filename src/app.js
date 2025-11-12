const express = require("express");
const { adminAuth } = require("./middlewares/auth");

const app = express();
const port = 7777;

// This will only handle GET call to /user
// app.get("/user/:name/:userId/:password",(req,res)=>{
//   console.log(req.params)
//   res.send({firstName:"Bimal",lastName:"podh", age:22})
// })

// Handle Auth middleware for all the GET, Post and  other ... Request
app.use(
  "/admin",adminAuth
);
app.get(
  "/user/getAllData",
  (req, res) => {
    // route Handler

    res.send("User method is called");
  }
);
app.get(
  "/admin/getAllData",
  (req, res) => {
    // route Handler
    console.log("user data is called");
    
    res.send("Get method is called");
  }
);
app.get(
  "/admin/deleteAllData",
  (req, res) => {
    // route Handler

    res.send("Get deleted method is called");
  }
);

app.listen(port, () => {
  console.log("server is succesfullly listening on port 777....");
});
