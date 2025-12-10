export function buildPrompt(metrics) {
  return `
You are an inventory analyst for a supermarket.
Use only the provided fields to decide whether a discount is needed.
Return only a single integer between 0 and 50.

Product:
Name: ${metrics.name}
Brand: ${metrics.brand}
Categories: ${metrics.categories}
Quantity Label: ${metrics.quantity_label}
Expiry Date: ${metrics.expiry_date}
Days Until Expiry: ${metrics.days_until_expiry}
Days Since Last Update: ${metrics.days_since_update}
Nutrition Grade: ${metrics.nutrition_grade}
Eco Score: ${metrics.ecoscore}

Rules:
1. If days_until_expiry is negative, the product is expired. Return 50.
2. If days_until_expiry is 0 to 7, return between 30 and 50.
3. If days_until_expiry is 8 to 30 AND days_since_update is more than 30, return between 20 and 40.
4. If days_since_update is more than 180, return between 10 and 30.
5. Otherwise return between 0 and 20.

You MUST return only one integer between 0 and 50.`;
}
