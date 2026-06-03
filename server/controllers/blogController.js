import fs from 'fs'
import {imagekit} from '../configs/imagekit.js';
import Blog from '../models/blog.js';
import Comment from '../models/comments.js';
import main from '../configs/gemini.js';


export const addBlog = async (req,res)=>{
    try{
        const{title, subtitle, description, category , isPublished} = JSON.parse(req.body.blog);
        const imageFile = req.file;

        //check if all fields are present
        if(!title || !description || !category || !imageFile){
            return res.json({success: false, message:"Missing required fields"})
        }

        const fileBuffer = fs.readFileSync(imageFile.path)

        //Upload image to image kit

        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: "/blogs"
        })

        //optimize the image using URL transformation
        const optimizedImageUrl = imagekit.url({
            path: response.filePath,
            transformation:[
                {quality: 'auto'}, //auto compression
                {format:'webp'}, //convert to modern format
                {width:'1280'} //width resize
            ]
        });
        const image = optimizedImageUrl;
        await Blog.create({title,subtitle,description,category,image,isPublished})

        res.json({success:true, message:"Blog added successfully"})

     } catch(error){
         res.json({success: false, message:error.message})

    }

}


export const getAllBlogs = async (req,res)=>{
    try{
        const blogs = await Blog.find({isPublished: true})
        res.json({success:true,blogs})
    }catch(error){
         res.json({success:false,message:error.message})
    }
}


export const getBlogById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id); // This should print the actual ID

        const blog = await Blog.findById(id);
        if (!blog) {
            return res.json({ success: false, message: "Blog not Found" });
        }

        res.json({ success: true, blog });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


export const deleteBlogById = async (req,res)=>{
    try{
        const {id}= req.body;
        await Blog.findByIdAndDelete(id)
        res.json({success:true, message:"Blog deleted successfully"})
    }catch(error){
        res.json({success:false,message:error.message})
    }
}

export const togglePublish = async (req,res)=>{
    try{
        const {id} = req.body;
        const blog = await Blog.findById(id);
        blog.isPublished = !blog.isPublished;
        await blog.save();
        res.json({success:true , message: "Blog status updated"})
    }catch(error){
        res.json({success: false, message:error.message})
    }
}

export const addComment = async (req,res) => {
    try{
        const {blog, name, content} = req.body;
         console.log("Received comment:", { blog, name, content }); // Add this
        await Comment.create({blog,name,content});
        res.json({success:true ,message: "Comment added for review"})


    }catch(error){

        res.json({success:false, message:error.message})
    }
}
export const getBlogComments = async (req,res) => {
    try{
        const {blogId}= req.query;
        const comments = await Comment.find ({blog: blogId,isApproved:true}).sort({createdAt: -1});
        res.json({success:true , comments})

    }catch(error){
        res.json({success:false, message:error.message})
    }

}

export const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;
    const content = await main(prompt + ' Generate a blog content for this topic in simple text format.');
    
    res.json({ success: true, content });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
