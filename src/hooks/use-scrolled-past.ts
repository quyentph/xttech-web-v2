import { useEffect, useState } from 'react';

/**
 * Trả về `true` (và giữ nguyên `true`) kể từ lần đầu trang được cuộn tới vị trí `getThreshold()` (px tính từ đầu trang).
 * Dùng cho các hành động "lăn xuống một đoạn thì kích hoạt 1 lần" (VD: tự mở modal đăng ký).
 *
 * @param getThreshold Hàm trả về mốc cuộn (px). Nên khai báo ngoài component hoặc bọc `useCallback` để không gắn lại listener mỗi lần render.
 * @param enabled Tắt theo dõi khi `false`.
 */
export const useScrolledPast = (getThreshold: () => number, enabled = true): boolean => {
  const [hasPassed, setHasPassed] = useState(false);

  useEffect(() => {
    if (!enabled || hasPassed) return;

    const check = () => {
      if (window.scrollY >= getThreshold()) setHasPassed(true);
    };

    // Kiểm tra ngay khung hình đầu: trường hợp reload mà trình duyệt khôi phục vị trí cuộn giữa trang
    const frame = window.requestAnimationFrame(check);
    window.addEventListener('scroll', check, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', check);
    };
  }, [enabled, hasPassed, getThreshold]);

  return hasPassed;
};
