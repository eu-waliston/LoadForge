
import express from "express";

const app = express();

const PORT = Number(process.env.PORT || 3000);
const INSTANCE_ID = process.env.INSTANCE_ID || "local";

app.disable("x-powered-by");
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    project: "LoadForge",
    message: "Requisicao processada com sucesso!",
    instance: INSTANCE_ID,
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    instance: INSTANCE_ID
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `[${INSTANCE_ID}] Servidor rodando na porta ${PORT}`
  );
});
