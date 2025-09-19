export const formatCurrentDateTime = (): string => {
  const now = new Date();

  const datePart = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
  });

  const timePart = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${datePart} at ${timePart}`;
};

export function formatDateTimeVN(dateInput: string | number | Date): string {
  const date = new Date(dateInput);

  return date.toLocaleString("en-US", {
    timeZone: "Asia/Ho_Chi_Minh", // Múi giờ Việt Nam
    month: "long",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

export function formatDateVN(dateInput: string | number | Date): string {
  const date = new Date(dateInput);

  return date.toLocaleString("en-US", {
    timeZone: "Asia/Ho_Chi_Minh", // Múi giờ Việt Nam
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

export const formatDuration = (updatedAt: Date, createdAt: Date) => {
  const processTimeMs =
    new Date(updatedAt).getTime() - new Date(createdAt).getTime();
  const processTimeSeconds = Math.floor(processTimeMs / 1000);

  const mins = Math.floor(processTimeSeconds / 60);
  const secs = processTimeSeconds % 60;

  if (mins > 0) {
    return `${mins} mins ${secs} secs`;
  }
  return `${secs} secs`;
};
export const formatSizeStorage = (size: number): string => {
  if (size < 1024) {
    return `${size} KB`;
  } else if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} MB`;
  } else {
    return `${(size / (1024 * 1024)).toFixed(2)} GB`;
  }
};
