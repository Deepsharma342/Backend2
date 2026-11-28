const app=require('./src/app');
const connectDB=require('./src/DB/database.js');
const PORT = process.env.PORT || 3000;

connectDB();



app.listen(PORT,()=>{
    console.log('Server is running on port 3000');
});