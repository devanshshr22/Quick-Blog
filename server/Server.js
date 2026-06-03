import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDB } from './configs/db.js';
import adminRouter from './Routes/adminRoutes.js';
import blogRouter from './Routes/blogRoutes.js';



const app = express();

// Middleware


app.use(cors())
app.use(express.json())

//Routes
app.get('/',(req,res)=>res.send("API is working"))
app.use('/api/admin',adminRouter)
app.use('/api/blog', blogRouter)


const PORT = process.env.PORT || 3000;

await connectDB();


app.listen(PORT ,  ()=>{
  console.log("Sever is Running on port " + PORT  )
})


export default app;