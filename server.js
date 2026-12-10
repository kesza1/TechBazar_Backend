import express from 'express'
import cors from 'cors'
import cloudinary from './cloudinaryConfig.js'

const app = express()
app.use(cors())
app.use(express.json({ limit: "5mb" }))


app.post('/api/uploadImage', async (req, resp) => {
    try {
        const { image } = req.body  
        const uploadResponse = await cloudinary.uploader.upload(image, { folder: "products" })
        resp.json({
            serverMsg: "Image uploaded!",
            url: uploadResponse.secure_url,
            public_id: uploadResponse.public_id
        })
    } catch (error) {
        console.log(error)
        resp.status(500).json({ serverMsg: "Feltöltés sikertelen" })
    }
})

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`A szerver hallgatózik a következő porton: ${port}`))



app.post('/api/deleteImage', async (req, resp) => {
    try {
        const { public_id } = req.body
        console.log("public_id a kliens oldalról:", public_id)
        const deleteResult = await cloudinary.uploader.destroy(public_id)
        if (deleteResult.result == "ok") resp.json({ serverMsg: "Kép törlése sikeres" })
        else resp.status(404).json({ serverMsg: "Nem található kép amit törölni kell!" })
    } catch (error) {
        console.log(error)
        resp.status(500).json({ serverMsg: "A képet nem sikerült törölni" })
    }
})