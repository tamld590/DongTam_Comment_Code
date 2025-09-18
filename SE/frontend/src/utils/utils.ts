//Định dạng format thời gian hiện tại
export const formatCurrentDateTime = (): string => {
  const now = new Date();// lấy thời gian hiện tại

  const datePart = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
  });// định dạng ngày theo kiểu en-US

  const timePart = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });// định dạng thời gian theo kiểu en-US

  return `${datePart} at ${timePart}`;// trả về ngày và thời gian
};

//Định dạng format thời gian
export function formatDateTimeVN(dateInput: string | number | Date): string {
  const date = new Date(dateInput);// lấy thời gian

  return date.toLocaleString("en-US", {
    timeZone: "Asia/Ho_Chi_Minh", // Múi giờ Việt Nam ở TP.HCM
    month: "long",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });// định dạng thời gian theo kiểu en-US
}

//Định dạng format ngày
export function formatDateVN(dateInput: string | number | Date): string {
  const date = new Date(dateInput);// lấy thời gian

  return date.toLocaleString("en-US", {
    timeZone: "Asia/Ho_Chi_Minh", // Múi giờ Việt Nam ở TP.HCM
    month: "long",
    day: "2-digit",
    year: "numeric",
  });// định dạng ngày theo kiểu en-US
}

//Định dạng format thời gian
export const formatDuration = (updatedAt: Date, createdAt: Date) => {
  //Tính thời gian truy cập từ thời gian tạo đến thời gian cập nhật
  const processTimeMs = new Date(updatedAt).getTime() - new Date(createdAt).getTime();
  const processTimeSeconds = Math.floor(processTimeMs / 1000);// chuyển thời gian thành giây

  const mins = Math.floor(processTimeSeconds / 60);// chia giây thành phút
  const secs = processTimeSeconds % 60;// lấy số giây còn lại

  if (mins > 0) {
    return `${mins} mins ${secs} secs`;// trả về số phút và giây
  }
  return `${secs} secs`;// trả về số giây
};

//Định dạng format dung lượng
export const formatSizeStorage = (size: number): string => {
  if (size < 1024) {
    return `${size} KB`;// trả về dung lượng dưới 1MB
  } else if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} MB`;// trả về dung lượng dưới 1GB
  } else {
    return `${(size / (1024 * 1024)).toFixed(2)} GB`;// trả về dung lượng trên 1GB
  }
};
