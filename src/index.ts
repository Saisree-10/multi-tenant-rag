import express from "express";
import cors from "cors";

import tenantRoutes from "./api/tenant.routes";
import documentRoutes from "./api/document.routes";
import searchRoutes from "./api/search.routes";
import chatRoutes from "./api/chat.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.use("/tenant", tenantRoutes);
app.use("/documents", documentRoutes);
app.use("/search", searchRoutes);
app.use("/chat", chatRoutes);

app.listen(3000, () => {
  console.log("Server started");
});