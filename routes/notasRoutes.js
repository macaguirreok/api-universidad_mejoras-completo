import {Router} from "express";
import { getNotas , getUnaNota , postNota } from "../controllers/notasControllers.js";

const router = Router();

router.get( "/" , getNotas );
router.get( "/:id" , getUnaNota );
router.post( "/" , postNota );

export default router;

