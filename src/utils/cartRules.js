export function getMaxQuantity(book, format) {
  if (format === "physical") return Math.max(0, book?.stock ?? 0);
  return Infinity;
}
