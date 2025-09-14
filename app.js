const express=require('express')

const app=express()
const bodyparser=require('body-parser')

const dishRouter=require('./router/dish.route')



app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:true}))

const mongoose=require('mongoose')

mongoose.connect('mongodb://localhost:27017/dream-restaurant')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Error:', err));




app.use(dishRouter)

app.listen(3000,()=>{
    console.log('server start work...')
})