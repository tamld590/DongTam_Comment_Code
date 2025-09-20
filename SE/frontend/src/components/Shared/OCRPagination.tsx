"use client";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const MAX_VISIBLE_PAGES = 4;//Số trang hiển thị trong pagination

interface IProps {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  onChangePage: (page: number) => void;
  onChangePageSize: (pageSize: number) => void;
}
//OCR hiển thị phân trang và số trang trong trang item
export function OCRPagination({
  currentPage,
  pageSize,
  totalPages,
  onChangePage,
  onChangePageSize,
}: IProps) {
  const handlePageChange = (page: number) => {
    // Chỉ thực hiện nếu trang nằm trong khoảng hợp lệ (từ 1 đến tổng số trang)
    if (page >= 1 && page <= totalPages) {
      onChangePage(page);//Thay đổi trang hiện tại
    }
  };
  
  // Hàm xử lý khi thay đổi số lượng item mỗi trang
  const handlePageSizeChange = (value: string) => {
    // Chuyển đổi giá trị (kích thước page) từ string sang number
    const size = parseInt(value, 10);
    // Cập nhật số lượng item mỗi trang
    onChangePageSize(size);
    // Reset về trang đầu tiên khi thay đổi số lượng item mỗi trang
    onChangePage(1);
  };
  
  // Hàm tạo danh sách các trang hiển thị trong thanh phân trang
  const getVisiblePages = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];
  
    // Nếu tổng số trang ít hơn hoặc bằng số trang tối đa hiển thị + 2
    // thì hiển thị tất cả các trang
    if (totalPages <= MAX_VISIBLE_PAGES + 2) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
  
    // Nếu đang ở các trang đầu (trang 1 hoặc 2)
    if (currentPage <= 2) {
      pages.push(1, 2, 3, 4, "...", totalPages);//Nếu trang hiện tại nhỏ hơn hoặc bằng 2, hiển thị các trang từ 1 đến totalPages
    } else if (currentPage >= totalPages - 1) {
      // Khi ở gần cuối (trang hiện tại là 1 trong 2 trang cuối cùng)
      // Hiển thị:
      // - Trang đầu tiên (1)
      // - Dấu "..." để chỉ còn các trang trung gian
      // - 4 trang cuối cùng (totalPages-3 đến totalPages)
      // Ví dụ: [1, "...", 7, 8, 9, 10] với totalPages = 10
      pages.push(
        1,
        "...",
        totalPages - 3,  // Trang thứ 3 từ cuối lên
        totalPages - 2,  // Trang thứ 2 từ cuối lên
        totalPages - 1,  // Trang áp chót
        totalPages       // Trang cuối cùng
      );//Nếu trang hiện tại lớn hơn hoặc bằng totalPages - 1, hiển thị các trang từ 1 đến totalPages
    } else {
      pages.push(1);// Thêm trang đầu tiên

      // Nếu trang hiện tại cách xa trang đầu (lớn hơn 3)
      // thì thêm dấu "..." để hiển thị các trang đầu bị ẩn 
      if (currentPage > 3) {
        pages.push("...");
      }
      
      // Tạo mảng các trang xung quanh trang hiện tại
      // Bao gồm: trang trước, trang hiện tại, trang sau
      const middlePages = [
        currentPage - 1,
        currentPage,
        currentPage + 1,
      ].filter((p) => p > 1 && p < totalPages);

      pages.push(...middlePages);

      // Nếu trang hiện tại cách xa trang cuối (nhỏ hơn totalPages - 2)
      // thì thêm dấu "..." để hiển thị các trang cuối bị ẩn
      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      pages.push(totalPages);
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="flex items-center justify-between mt-4">
      {/* Select page size bên trái */}
      <div className="flex items-center gap-2">
        <Select value={pageSize.toString()} onValueChange={handlePageSizeChange}>
          <SelectTrigger className="w-[100px]">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="50">50</SelectItem>
            <SelectItem value="100">100</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Pagination bên phải */}
      <Pagination className="items-end justify-end">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(currentPage - 1);
              }}
            />
          </PaginationItem>

          {visiblePages.map((page, index) =>
            page === "..." ? (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={page}>
                <PaginationLink
                  href="#"
                  isActive={currentPage === page}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePageChange(page);
                  }}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            )
          )}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(currentPage + 1);
              }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
