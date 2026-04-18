import clsx from "clsx";

export function cn(...inputs) {
  return clsx(inputs);
}

export function formatFrenchDate(dateString) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(new Date(dateString));
}
