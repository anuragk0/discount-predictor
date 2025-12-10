import express from "express";
import { fetchProducts } from "../services/offService.js";
import { computeMetrics } from "../utils/metrics.js";
import { buildPrompt } from "../utils/promptBuilder.js";
import { getDiscountFromAI } from "../services/openaiService.js";

const router = express.Router();

router.get("/raw", async (req, res) => {
  try {
    const category = req.query.category || process.env.CATEGORY;
    const pageSize = Number(req.query.pageSize || process.env.PAGE_SIZE);

    const products = await fetchProducts(category, pageSize);
    res.json({ count: products.length, products });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

router.get("/analyze", async (req, res) => {
  const requestTimeout = setTimeout(() => {
    if (!res.headersSent) {
      res.status(504).json({ 
        error: "Request timeout. Try reducing page_size parameter." 
      });
    }
  }, 60000); 

  try {
    const category = req.query.category || process.env.CATEGORY;
    const pageSize = Number(req.query.pageSize || process.env.PAGE_SIZE);

    const products = await fetchProducts(category, pageSize);
    const results = [];

    for (const p of products) {
      const metrics = computeMetrics(p);
      const prompt = buildPrompt(metrics);
      const discount = await getDiscountFromAI(prompt);

      results.push({ metrics, discount });
    }

    clearTimeout(requestTimeout); 
    res.json({ resultsCount: results.length, results });
  } catch (err) {
    clearTimeout(requestTimeout); 
    console.error(err);
    const errorMessage = err.message.includes("page_size") 
      ? err.message 
      : "Failed to analyze. Try reducing page_size parameter.";
    res.status(500).json({ error: errorMessage });
  }
});

export default router;
