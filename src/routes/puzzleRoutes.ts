import { Router } from "express";
import { PuzzleController } from "../controllers/puzzleController.js";

export const PuzzleRoutes = Router();

PuzzleRoutes.get('/', PuzzleController.getRandomPuzzle);
PuzzleRoutes.get('/categories', PuzzleController.getCategories);
PuzzleRoutes.get('/:category', PuzzleController.getRandomPuzzleByCategory);

