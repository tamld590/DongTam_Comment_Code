"use client"

import * as React from "react"
import useEmblaCarousel, {
  type UseEmblaCarouselType,
} from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Định nghĩa các kiểu dữ liệu cho Carousel, nơi điều hướng người dùng sang trang tiếp theo hoặc quay về trang trước
/** API của Embla Carousel */
type CarouselApi = UseEmblaCarouselType[1]
/** Các tham số của hook useEmblaCarousel */
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
/** Các tùy chọn của Carousel */
type CarouselOptions = UseCarouselParameters[0]
/** Các plugin của Carousel */
type CarouselPlugin = UseCarouselParameters[1]

/**
 * Props của component Carousel
 * @property {CarouselOptions} [opts] - Các tùy chọn cấu hình cho Embla Carousel
 * @property {CarouselPlugin} [plugins] - Các plugin của Embla Carousel
 * @property {'horizontal'|'vertical'} [orientation='horizontal'] - Hướng của carousel
 * @property {(api: CarouselApi) => void} [setApi] - Callback nhận API của carousel
 */
type CarouselProps = {
  opts?: CarouselOptions
  plugins?: CarouselPlugin
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
}

/**
 * Ngữ cảnh (context) của Carousel
 * Chứa các thông tin và phương thức điều khiển carousel
 */
type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]  // Ref đến container của carousel
  api: ReturnType<typeof useEmblaCarousel>[1]          // API của Embla Carousel
  scrollPrev: () => void                               // Cuộn đến slide trước
  scrollNext: () => void                               // Cuộn đến slide tiếp theo
  canScrollPrev: boolean                               // Có thể cuộn về trước không
  canScrollNext: boolean                               // Có thể cuộn tiếp không
} & CarouselProps

// Tạo context cho Carousel
const CarouselContext = React.createContext<CarouselContextProps | null>(null)

/**
 * Hook tùy chỉnh để sử dụng Carousel context
 * @throws Nếu được sử dụng bên ngoài Carousel component
 */
function useCarousel() {
  const context = React.useContext(CarouselContext)//Lấy ngữ cảnh của Carousel

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }

  return context
}

/**
 * Component Carousel chính
 * - Cung cấp ngữ cảnh cho các component con
 * - Quản lý trạng thái và sự kiện của carousel
 * - Hỗ trợ cả hướng ngang và dọc
 */
function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  // Khởi tạo Embla Carousel
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y", // Thiết lập trục cuộn
    },
    plugins
  )
  
  // State theo dõi khả năng cuộn
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  // Callback khi có sự kiện chọn slide mới
  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  // Hàm cuộn về slide trước
  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  // Hàm cuộn đến slide tiếp theo
  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  // Xử lý sự kiện bàn phím
  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext]
  )

  // Cập nhật API khi có thay đổi
  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  // Đăng ký sự kiện khi component được mount
  React.useEffect(() => {
    if (!api) return
    
    // Cập nhật trạng thái ban đầu
    onSelect(api)
    
    // Đăng ký sự kiện
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    // Hủy đăng ký khi unmount
    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation: 
        orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown}
        className={cn("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

/**
 * Component chứa nội dung của Carousel
 * - Tạo vùng chứa có thể cuộn
 * - Hỗ trợ cả hướng ngang và dọc
 */
function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div
      ref={carouselRef}
      className="overflow-hidden"
      data-slot="carousel-content"
    >
      <div
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      />
    </div>
  )
}

/**
 * Component đại diện cho một item trong Carousel
 * - Mỗi item chiếm toàn bộ chiều rộng/cao của viewport
 * - Hỗ trợ margin cho việc tạo khoảng cách giữa các item
 */
function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full", // Đảm bảo mỗi item chiếm toàn bộ viewport
        orientation === "horizontal" ? "pl-4" : "pt-4", // Thêm padding tùy theo hướng
        className
      )}
      {...props}
    />
  )
}

/**
 * Nút điều hướng về slide trước
 * - Tự động vô hiệu hóa khi không thể cuộn thêm
 * - Hỗ trợ tùy chỉnh giao diện thông qua props
 */
function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal"
          ? "-top-8 right-0 -translate-y-1/2"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

/**
 * Nút điều hướng đến slide tiếp theo
 * - Tự động vô hiệu hóa khi không thể cuộn thêm
 * - Hỗ trợ tùy chỉnh giao diện thông qua props
 */
function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal"
          ? "-top-8 right-0 -translate-y-1/2"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}
