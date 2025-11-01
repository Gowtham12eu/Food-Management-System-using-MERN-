const mongoose=require('mongoose')
const DataBase=()=>mongoose.connect(process.env.DB_URL).then(con=>
{
    console.log("Mongoose is successfully connected:"+con.connection.host)
})
module.exports=DataBase;