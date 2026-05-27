import express from "express";
import { upload } from "../middleware/upload";
import { prisma } from "../config/db";

const fs = require("fs");
const pdfParse = require("pdf-parse");

import { chunkText } from "../utils/chunkText";

const router = express.Router();

router.post(
  "/:tenantId/documents",
  upload.single("file"),

  async (req: any, res: any) => {

    try {

      const tenantId = req.params.tenantId;

      const fileBuffer = fs.readFileSync(req.file.path);

      const data = await pdfParse(fileBuffer);

      const chunks = chunkText(data.text);

      const document = await prisma.document.create({
        data: {
          tenantId: tenantId,
          filename: req.file.originalname,
          content: data.text
        }
      });

      for (const chunk of chunks) {

        await prisma.chunk.create({
          data: {
            documentId: document.id,
            content: chunk
          }
        });

      }

      return res.json({
        message: "Document uploaded successfully",
        document
      });

    } catch (error) {

      console.log(error);

      return res.status(500).json({
        error: "Upload failed"
      });

    }

  }
);

router.delete("/:documentId", async (req: any, res: any) => {

  try {

    const { documentId } = req.params;

    await prisma.chunk.deleteMany({
      where: {
        documentId
      }
    });

    await prisma.document.delete({
      where: {
        id: documentId
      }
    });

    return res.json({
      message: "Document deleted successfully"
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      error: "Delete failed"
    });

  }

});

export default router;