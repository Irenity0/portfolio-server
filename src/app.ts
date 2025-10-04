import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"


const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173" || "http://localhost:3000",
    credentials: true,
  }),
)


// Catch invalid JSON
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload. Please fix your request body.",
    })
  }
  next(err)
})


// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "portfolio server is running uwu!",
    timestamp: new Date().toISOString(),
  })
})

// Simple root API endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "POrtfolio server uwu",
  })
})


// Global error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Global Error:", error)
  res.status(500).json({
    success: false,
    message: "Internal server error",
    error: process.env.NODE_ENV === "development" ? error.message : undefined,
  })
})

export default app