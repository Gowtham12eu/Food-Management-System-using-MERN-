const express=require('express');
const app=express()
const dotenv=require('dotenv')
const path=require('path')
const cors=require('cors')
const ConnectDataBase=require('./config/ConnectingDataBase')
dotenv.config({path:path.join(__dirname,'config','config.env')})
const product=require('./Router/Productroute')
const order=require('./Router/Orderroute')
ConnectDataBase();
app.use(express.json());
app.use(cors());
app.use('/food/v5',product)
app.use('/food/v5',order)
app.listen(process.env.PORT,()=>{
    console.log(`Server Listen to the port ${process.env.PORT} in ${process.env.ENV_Production}`)
})
