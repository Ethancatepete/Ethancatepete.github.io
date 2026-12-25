export function emphasize(text) {
  return text.split('**').map((part, index) => {
    if (index % 2 === 0) return part;
    const strong = document.createElement('strong');
    strong.textContent = part;
    return strong;
  });
}
