export const EVENT_STATUS_LABELS = {
  planned: "Planned",
  confirmed: "Confirmed",
  past: "Past",
};

export function formatEventDate(value) {
  if (!value) return "Date to be announced";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be announced";
  return date.toLocaleString("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
