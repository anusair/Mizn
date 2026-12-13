export const formatDate = (date: string) => {
  if (!date) return "";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
};

export const getTimeDifference = (date: string) => {
  const currentTime = new Date();
  const givenTime = new Date(date);

  const difference = currentTime.getTime() - givenTime.getTime();
  const minutes = Math.floor(difference / (1000 * 60));
  const hours = Math.floor(difference / (1000 * 60 * 60));
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return formatTime(minutes , "minute");
  if (hours < 24) return formatTime(hours, "hour");
  if (days < 30) return `${days} days ago`;
  if (months < 12) return `${months} months ago`;

  return formatTime(years, "year");
};

const formatTime = (value: number, unit: string) => {
  return `${value} ${unit}${value !== 1 ? "s" : ""} ago`;
};
