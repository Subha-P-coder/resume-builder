import express from 'express';
import {
    createResumes,
    getUserResumes,
    getResumeById,
    updateResume,
    deleteResume
} from "../controllers/resumeController.js"
import { protect } from '../middlewares/authMiddleware.js';
import uploadResumeImage from "../controllers/uploadImages.js"

const router = express.Router();

router.post("/",protect,createResumes);  //Create Resume
router.get("/",protect,getUserResumes);  //Get Resume
router.get("/:id",protect,getResumeById);  //Get Resume by Id
router.put("/:id",protect,updateResume);  //Update Resume
router.put("/:id/upload-image",protect,uploadResumeImage);  //Upload image

router.delete('/:id',protect,deleteResume);  //delete resume

export default router;