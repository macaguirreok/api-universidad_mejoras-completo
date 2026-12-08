import {Router} from "express";
import { getAllInscripciones, getOneInscripcion } from "../controllers/inscripcionesControllers.js"; 

const router = Router();

router.get("/" , getAllInscripciones);
router.get("/:id" , getOneInscripcion);

export default router;

