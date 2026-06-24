export function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function firstName(name) {
  return name.split(" ")[1] ?? name.split(" ")[0];
}
