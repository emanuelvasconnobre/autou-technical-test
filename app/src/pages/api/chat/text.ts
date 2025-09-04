import { ClassifyUsecase } from "@/application/api/chat/classify.usecase";
import { ClassificationRepositoryImpl } from "@/infrastructure/repositories";
import type { NextApiRequest, NextApiResponse } from "next";

const repository = new ClassificationRepositoryImpl();
const classifyUsecase = new ClassifyUsecase(repository);

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    return POST(req, res);
  } else {
    res.status(404).json({ error: "Rota não encontrada" });
  }
}

async function POST(req: NextApiRequest, res: NextApiResponse) {
  const body = await req.body;

  if (!body.text || body.text.trim().length === 0) {
    return res.status(400).json({ error: "Texto inválido" });
  }

  const { text } = body;

  const result = await classifyUsecase.execute({
    text,
  });

  if (result.success) {
    return res.status(200).json({ message: "Success", data: result.data });
  } else {
    if (!result.error) {
      return res.status(500).json({ message: "Ocorreu um erro inesperado." });
    }

    const { error } = result;

    return res.status(error.status).json({ message: error.message });
  }
}
