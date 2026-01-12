import express from 'express';
import Book from '../models/bookModel.js'

const router=express.Router();




//Route to save a new book
router.post("/",async (req,res)=>{
    try {
        // console.log(req.body);
        
        if(
            !req.body.title ||
            !req.body.author ||
            !req.body.publishYear
        ){
            return res.status(400).send({message:'send all required fields : title, author, publishYear'})
        }
        const newBook ={
            title:req.body.title,
            author:req.body.author,
            publishYear:req.body.publishYear
        };
        // console.log("This is new book",newBook);
        const book=await Book.create(newBook);
        return res.status(201).send(book);
    } catch (error) {
        console.log(error.message);
        response.status(500).send({message:error.message});
    }
})

//route to get all books from database
router.get("/",async (req,res)=>{
    try {
        const book=await Book.find({});
        return res.status(200).json({
            count:book.length,
            data:book
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).send({message:error.message});
    }
})

// route to get a book by id
router.get("/:id",async (req,res)=>{
    try {
        const id=req.params.id;
        const book=await Book.findById(id);
        // res.send(book);
        return res.status(200).json(book);
    } catch (error) {
        console.log(error.message);
        res.status(500).send({message:error.message});
    }
})

// route to update the data 
router.put("/:id",async (req,res)=>{
    try {
        if(
            !req.body.title ||
            !req.body.author ||
            !req.body.publishYear
        ){
            return res.status(400).send({
                message:"send all the required fields properly"
            });
        }
        const { id }=req.params;
        const book =await Book.findByIdAndUpdate(id,req.body);
        if(!book){
            return res.status(404).json({message:"Book not found"}); 
        }
        return res.status(200).send({message:"Book updated successfully"});
    } catch (error) {
        console.log(error.message);
        res.status(300).send({message:error.message});
    }
})


// route to delete the data
router.delete("/:id",async (req,res)=>{
    try {
        const {id}=req.params;
        const book=await Book.findByIdAndDelete(id);
        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        return res.status(200).send({message:"Book deleted successfully"});
    } catch (error) {
        console.log(error.message);
        res.status(404).send({message:error.message});
    }
})

export default router;