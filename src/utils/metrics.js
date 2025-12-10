import dayjs from "dayjs";

// Used AI for this parsing logic due to complexity of formats
function parseExpiry(exp) {
  if (!exp) return null;

  const lower = exp.toLowerCase().trim();

  // 1. Duration format: "30days", "30 days", "30day"
  const durationMatch = lower.match(/(\d+)\s*day/);
  if (durationMatch) {
    const days = Number(durationMatch[1]);
    return dayjs("2025-11-30").add(days, "day");
  }

  // 2. Now clean for date parsing
  const cleaned = exp.replace(/[^\d\-\/\.]/g, "");

  // Try YYYY-MM-DD
  let d = dayjs(cleaned);
  if (d.isValid()) return d;

  // Try DD/MM/YYYY
  const dmY = cleaned.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (dmY) {
    return dayjs(`${dmY[3]}-${dmY[2]}-${dmY[1]}`);
  }

  // Try DD.MM.YYYY or DD.MM.YY
  const dmY2 = cleaned.match(/^(\d{2})\.(\d{2})\.(\d{2,4})$/);
  if (dmY2) {
    const year =
      dmY2[3].length === 2 ? `20${dmY2[3]}` : dmY2[3];
    return dayjs(`${year}-${dmY2[2]}-${dmY2[1]}`);
  }

  // DD/MM/YY (two-digit year)
    const dmyShort = cleaned.match(/^(\d{2})\/(\d{2})\/(\d{2})$/);
    if (dmyShort) {
    return dayjs(`20${dmyShort[3]}-${dmyShort[2]}-${dmyShort[1]}`);
    }


  return null;
}



export function computeMetrics(product) {
  const today = dayjs();

  const expiry = parseExpiry(product.expiration_date);
  const daysUntilExpiry = expiry ? expiry.diff(today, "day") : null;

  const lastModified = product.last_modified_t
    ? dayjs.unix(product.last_modified_t)
    : null;
  const daysSinceUpdate = lastModified ? today.diff(lastModified, "day") : null;

  return {
    id: product._id,
    name: product.product_name,
    brand: product.brands,
    quantity_label: product.quantity,
    categories: product.categories,
    expiry_date: product.expiration_date || null,
    days_until_expiry: daysUntilExpiry,
    last_modified_t: product.last_modified_t,
    days_since_update: daysSinceUpdate,
    nutrition_grade: product.nutrition_grades,
    ecoscore: product.ecoscore_grade
  };
}
