const express = require('express')
const requireSignIn = require('../controllers/userController').requireSignIn
const {createPostController, getAllPostController,getUserPostsController, deletePostController, updatePostController} = require('../controllers/postController')

const router = express.Router()

//createPost route
router.post("/create-post", requireSignIn, createPostController)

router.get("/get-all-posts", getAllPostController)

router.get("/get-user-posts", requireSignIn, getUserPostsController)

router.delete("/delete-post/:id", requireSignIn, deletePostController)

router.put("/update-post/:id", requireSignIn, updatePostController)

module.exports = router

