const express = require('express');
const path = require("path");
const mongoose  = require("mongoose");
const cookieParser = require('cookie-parser');
const Blog = require('./models/blog');

const {checkforAuthenticationCookie}= require('./middlewares/authentication');

const userRouter = require('./Routes/user');
const blogRouter = require("./Routes/blog");


const app = express();
const PORT = 8000;
mongoose.connect('mongodb://localhost:27017/blogify').then(console.log('mongodb connected'));

app.set("view engine", "ejs");
app.set("views",path.resolve("./views") );

app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use(checkforAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));
// Routes 
app.get("/",async(req,res)=>{
    const allBlogs = await Blog.find({});
   res.render("home",{
        user:req.user,
        blogs: allBlogs,
    }); 
  
})
app.use('/user', userRouter);
app.use("/blog",blogRouter);

app.listen(PORT, ()=> console.log(`server is started at ${PORT}`));