import express from "express"
import multer from "multer"
import { postModel } from "./models/post.model.js"
import uploadToImageKit from "./services/imagekit.service.js"

const upload = multer({storage: multer.memoryStorage()})
const app = express()

app.use(express.json())


app.post('/create-post', upload.single("image"), async (req, res)=>{
    const response = await uploadToImageKit(req.file.buffer)

    const post = await postModel.create({
        image: response.url,
        caption: req.body.caption
    })

    res.status(200).json({
        message: "post created",
        post
    })
})

app.get('/posts', async (req, res)=>{
    const posts = await postModel.find()

    res.status(200).json({
        message: "post fetched successfully",
        post: posts
    })
})

export default app