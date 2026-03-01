import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Ensure public directory exists
  if (!fs.existsSync("public")) {
    fs.mkdirSync("public");
  }

  // API route for uploading profile picture
  app.post("/api/upload-profile", (req, res) => {
    const dest = path.join(process.cwd(), "public", "profile.jpg");
    const fileStream = fs.createWriteStream(dest);
    
    req.pipe(fileStream);
    
    fileStream.on("finish", () => {
      res.json({ success: true, message: "Profile picture updated!" });
    });
    
    fileStream.on("error", (err) => {
      console.error(err);
      res.status(500).json({ success: false, error: err.message });
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
