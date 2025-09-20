//utils.ts
//Định dạng ngày giờ
export const formatCurrentDateTime = (): string => {
  const now = new Date();
  //Định dạng ngày theo ngay/thang/nam
  const datePart = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
  });
  //Định dạng thời gian theo giờ/phút
  const timePart = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return `${datePart} at ${timePart}`;//Trả về ngày và thời gian
};
//Định dạng ngày giờ theo Việt Nam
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
  });//Trả về ngày và thời gian
}
//Định dạng ngày theo Việt Nam
export function formatDateVN(dateInput: string | number | Date): string {
  const date = new Date(dateInput);

  return date.toLocaleString("en-US", {
    timeZone: "Asia/Ho_Chi_Minh", // Múi giờ Việt Nam
    month: "long",
    day: "2-digit",
    year: "numeric",
  });//Trả về ngày và tháng năm
}

//Định dạng thời gian xử lý
export const formatDuration = (updatedAt: Date, createdAt: Date) => {
  const processTimeMs =
    new Date(updatedAt).getTime() - new Date(createdAt).getTime();//Tính thời gian xử lý từ thời gian tạo đến thời gian cập nhật
  const processTimeSeconds = Math.floor(processTimeMs / 1000);//Chuyển thành giây

  const mins = Math.floor(processTimeSeconds / 60);//Chuyển thành phút
  const secs = processTimeSeconds % 60;//Lấy giây

  if (mins > 0) {
    return `${mins} mins ${secs} secs`;//Trả về phút và giây
  }
  return `${secs} secs`;//Trả về giây
};
//Định dạng kích thước storage
export const formatSizeStorage = (size: number): string => {
  if (size < 1024) {
    return `${size} KB`;//Kích thước nhỏ hơn 1 KB
  } else if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(2)} MB`;//Kích thước nhỏ hơn 1 MB, làm tròn 2 chữ số thập phân
  } else {
    return `${(size / (1024 * 1024)).toFixed(2)} GB`;//Kích thước lớn hơn 1 MB, làm tròn 2 chữ số thập phân
  }
};
