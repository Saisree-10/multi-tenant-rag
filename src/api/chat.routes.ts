import express from "express";
import { prisma } from "../config/db";

const router = express.Router();

router.post("/", async (req: any, res: any) => {

  try {
 const { query } = req.body;

const firstWord = query.split(" ")[0];

const chunks = await prisma.chunk.findMany({
  where: {
    content: {
      contains: firstWord,
      mode: "insensitive"
    }
  },
  take: 5
});

    const answer = chunks
      .map(chunk => chunk.content)
      .join("\n\n");

    return res.json({
      answer
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      error: "Chat failed"
    });

  }

});

export default router;