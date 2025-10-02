const express=require('express');
const app=express();
const userModel=require('./usermodel');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set('view engine','ejs');
const path=require('path');
app.use(express.static(path.join(__dirname,'/public')));

app.get('/',function(req,res){
    res.send('Hello World');
})
app.get('/create',async function(req,res){
    let user=await userModel.create({
        name:"harsh",
        age:"21",
        email:"nitesh200@gmail.com",
        userName:"yo"
    })
    res.send(user);
})
app.get('/update',async function(req,res){

    let up=await userModel.findOneAndUpdate({userName:"yo"},{name:"nitesh"},{new:true})
    console.log(up);

    res.send(up);
})
app.get('/read',async function(req,res){

    let up=await userModel.find()
    

    res.send(up);
})
app.listen(3000)