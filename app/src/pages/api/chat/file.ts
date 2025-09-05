import { ClassifyUsecase } from "@/application/api/chat/classify.usecase";
import { ClassificationRepositoryImpl } from "@/infrastructure/repositories";
import type { NextApiRequest, NextApiResponse } from "next";

import { File, Files, IncomingForm } from "formidable";
import { WinstonLogger } from "@/infrastructure/winston";
import { readFileSync } from "fs";

export const config = {
  api: {
    bodyParser: false,
  },
};

const repository = new ClassificationRepositoryImpl();
const classifyUsecase = new ClassifyUsecase(repository);

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    return POST(req, res);
  } else {
    res.status(404).json({ error: "Rota não encontrada" });
  }
}

const logger = WinstonLogger.getInstance();

async function POST(req: NextApiRequest, res: NextApiResponse) {
  const files: File[] | undefined = await new Promise((resolve, reject) => {
    const form = new IncomingForm({
      keepExtensions: true,
      multiples: false,
    });
    form.parse(req, (err: any, fields: any, files: Files<string>) => {
      if (err) reject(err);
      resolve(files?.file);
    });
  });

  if (!files || !files[0]) {
    return res.status(400).json({ error: "Arquivo obrigatório" });
  }

  const file = files[0];
  const fileObject = {
    content: Buffer.from(readFileSync(file.filepath)),
    filename: file.originalFilename || "unknown",
  };

  logger.info(`Arquivo recebido: ${fileObject.filename}`);

  const result = await classifyUsecase.execute({
    file: fileObject,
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
