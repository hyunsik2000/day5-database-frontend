import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@query/clientQuery";
import { getFilms } from "@api/endpoints";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

queryClient.prefetchQuery({
  queryKey: ["films"], // films 만 먼저 받아오자 -> 쿼리 키 설정
  // 함수 전달하기 -> fetch 받아올 함수 설정
  queryFn: async () => {
    const res = await getFilms();
    return res.data ?? res;
  },
});

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <ReactQueryDevtools initialIsOpen={false} />
    {/* 여기서 [films] 키에 들어간 값 확인 하기 위해 추가*/}
  </QueryClientProvider>
);
