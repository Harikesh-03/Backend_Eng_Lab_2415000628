const express = require('express');
const session = require('express-session');
const cookie = require('cookie-parser');
const cookieParser = require('cookie-parser');

const app = express();
app.use(cookieParser());
app.use(
    session({
        secret:"MysecretKey",
        resave:false,
        saveUninitialized:false
    })
)
app.get('/',(req,res)=>{
    res.send("Welcome To Home Page");
})
app.post('/login',(req,res)=>{
    const {username} = req.body;
    const {role} = req.body;
    res.session.user={username,role};
    res.cookie("username",username,{
        maxAge:24*60*60*1000,
        httpOnly:true,
        secure: false
    })
    
})
app.get('/courses',(req,res)=>{
    if(username){
        res.send("You can view courses")
    }
    else{
        res.redirect('/login');
    }
})
app.get('/createcourses',(req,res)=>{
    if(role == "instructor"){
        res.send("You can create courses");
    }
    else{
        res.send("Access Denied")
    }
})
app.get('/profile',(req,res)=>{

})
app.get('/logout',(req,res)=>{
    req.session.destroy();
    res.send("Logut successfully")
})
app.listen(3000,()=>{
    console.log("server running successfully at https://localhost:3000")
})