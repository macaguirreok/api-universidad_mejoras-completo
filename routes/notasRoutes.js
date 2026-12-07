import {Router} from "express";
import { getNotas , getUnaNota , postNota , putNota , deleteNota} from "../controllers/notasControllers.js";

const router = Router();

router.get( "/" , getNotas );
router.get( "/:id" , getUnaNota );
router.post( "/" , postNota );
router.put("/:id", putNota );
router.delete("/:id", deleteNota);

export default router;

