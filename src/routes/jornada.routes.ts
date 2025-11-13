import { Router, Request, Response } from "express";
import { getJornadas } from "../services/jornada.service";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  try {
    const { sessionID } = req.query;
    const jornadas = getJornadas();

    if (sessionID && jornadas[sessionID as string]) {
      return res.json({ [sessionID as string]: jornadas[sessionID as string] });
    }

    res.json(jornadas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erro ao processar jornadas." });
  }
});

export default router;
