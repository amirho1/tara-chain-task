import getTopTrendingTokens from "@/apis/getTopTnedingTokens";
import Hero from "@/components/Hero";
import TopTrendingTokens from "@/components/TopTrendingTokens";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

export default async function Home() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["tokens"],
    queryFn: getTopTrendingTokens,
  });

  return (
    <div className="[&>*]:mt-[60px]">
      <Hero />

      <HydrationBoundary state={dehydrate(queryClient)}>
        <TopTrendingTokens />
      </HydrationBoundary>

      <footer className="text-center p-6 mt-14 text-white/50 text-sm absolute bottom-0 w-full">
        Copyright © {new Date().getFullYear()} All rights reserved. Tarachain
      </footer>
    </div>
  );
}
