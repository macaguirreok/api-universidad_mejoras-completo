import {Router} from "express";
import { getAllInscripciones, getOneInscripcion , postInscripcion , deleteInscripcion, putInscripcion } from "../controllers/inscripcionesControllers.js"; 

const router = Router();

router.get("/" , getAllInscripciones);
router.get("/:id" , getOneInscripcion);
router.post("/" , postInscripcion);
router.delete("/:id" , deleteInscripcion);
router.put("/:id" , putInscripcion);

export default router;

