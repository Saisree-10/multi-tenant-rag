import { Router } from "express";
import { prisma } from "../config/db";

const router = Router();

router.post("/", async (req, res) => {

  try {

    const { name } = req.body;

    const tenant = await prisma.tenant.create({
      data: {
        name
      }
    });

    res.json(tenant);

  } catch (error) {

    res.status(500).json({
      error: "Failed to create tenant"
    });

  }

});

export default router;