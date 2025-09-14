import express from "express"

const app = express()

app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

app.get("/health", (request, response) => {
    response.json({
        status: "OK",
        timestamp: new Date().toISOString()
    })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`Server is running at: ${PORT}`)
})