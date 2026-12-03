export function greeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "صبح بخیر";
  if (hour < 17) return "عصر بخیر";
  return "شب بخیر";
}

export function initialsOf(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}
