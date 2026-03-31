const postModel = require("../models/postModel")

const createPostController = async (req, res) =>{
    try{
        const {title, description} = req.body

        if(!title || !description){
            return res.status(500).send({
                success: false,
                message: "Please enter all fields",
            })  
        }

        const post = await new postModel({
            title,
            description,
            postedBy: req.auth._id
        })

        post.save()

        console.log(post)
        console.log(req)

        return res.status(200).send({
            success: true,
            message: "Post created successfully",
            post
        })
    }catch(error){
        console.log(`Error in createPostController ${error.message}`)
        return res.status(500).send({
            success: false,
            message: "Error in createPost API",
            error: error.message    
        })
    }
}


const getAllPostController = async (req, res) =>{
    try{
        const posts = await postModel.find().populate("postedBy", "_id name").sort({createdAt: -1}) 
        return res.status(200).send({
            success: true,
            message: "Posts fetched successfully",
            posts
        })

    }catch(error){
        console.log(`Error in getAllPostController ${error.message}`)
        return res.status(500).send({
            success: false,
            message: "Error in getAllPostController API",
            error: error.message
        })
    }
}


const getUserPostsController = async (req, res) => {
    try{
        const userPosts = await postModel.find({postedBy: req.auth._id}).populate("postedBy", "_id name").sort({createdAt: -1})
        return res.status(200).send({
            success: true,
            message: "User posts fetched successfully",
            userPosts
        })

    }catch(error){
        console.log(`Error in getUserPostsController ${error.message}`)
        return res.status(500).send({
            success: false,
            message: "Error in getUserPostsController API",
            error: error.message
        })
    }
}


const deletePostController = async (req, res) =>{
    try{
        const postId = req.params.id
        const post  = await postModel.findById(postId)

        if(!post){
            return res.status(404).send({
                success: false,
                message: "Post not found"
            })
        }
        if(post.postedBy.toString() !== req.auth._id.toString()){
            return res.status(403).send({
                success: false,
                message: "Unauthorized to delete this post"
            })
        }
        await postModel.findByIdAndDelete(postId)
        
        return res.status(200).send({
            success: true,
            message: "Post deleted successfully"
        })
    }catch(error){
        console.log(`Error in deletePostController ${error.message}`)
        return res.status(500).send({
            success: false,
            message: "Error in deletePostController API",
            error: error.message
        })
    }
}

const updatePostController = async (req, res) =>{
    try{
        const postId = req.params.id
        const {title, description} = req.body
        const post  = await postModel.findById(postId)

        if(!post){
            return res.status(404).send({
                success: false,
                message: "Post not found"
            })
        }
        if(post.postedBy.toString() !== req.auth._id.toString()){
            return res.status(403).send({
                success: false,
                message: "Unauthorized to update this post"
            })
        }

        post.title = title || post.title
        post.description = description || post.description

        await post.save()

        return res.status(200).send({
            success: true,
            message: "Post updated successfully",
            post
        })
        
    }catch(error){
        console.log(`Error in updatePostController ${error.message}`)
        return res.status(500).send({
            success: false,
            message: "Error in updatePostController API",
            error: error.message
        })
    }
}

module.exports = {createPostController, getAllPostController, getUserPostsController, deletePostController, updatePostController}
