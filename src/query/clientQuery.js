import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000, // 30초 동안은 재 요청 안하기
      gcTime: 5 * 60_000, // 캐시 보관 시간을 5분으로
      retry: 1,
    },
  },
});
