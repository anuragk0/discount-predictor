import axios from "axios";

export async function fetchProducts(category, pageSize) {
  const fields = [
    "product_name",
    "brands",
    "expiration_date",
    "quantity",
    "categories",
    "last_modified_t",
    "nutrition_grades",
    "ecoscore_grade",
    "_id"
  ].join(",");

  const url = `https://world.openfoodfacts.org/api/v2/search?categories_tags_en=${encodeURIComponent(
    category
  )}&tagtype_0=misc&tag_0=expiration_date&fields=${fields}&page_size=${pageSize}`;

  const res = await axios.get(url, {
    headers: {
      'User-Agent': 'AI-Predictor/1.0'
    }
  });

  const filtered = (res.data.products || []).filter(
    (p) => p.expiration_date && p.expiration_date.trim() !== ""
  );

  return filtered;
}

