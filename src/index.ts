import express from "express";
import cors from "cors";
import jornadaRoutes from "./routes/jornada.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/jornada",jornadaRoutes);
const PORT = 3000;
app.listen(PORT, ()=>console.log(`Servidor rodando na porta ${PORT}`));