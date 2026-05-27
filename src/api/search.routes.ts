import express from "express";
import { prisma } from "../config/db";

const router = express.Router();

router.post("/", async (req: any, res: any) => {

  try {

    const { query } = req.body;

    const chunks = await prisma.chunk.findMany({
      where: {
        content: {
          contains: query,
          mode: "insensitive"
        }
      }
    });

    return res.json({
      results: chunks
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      error: "Search failed"
    });

  }

});

export default router;