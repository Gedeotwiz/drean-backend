import express from "express"
import controller from "../controller/userController.js"


const router = express.Router()
router.get("/user",controller)

export default router