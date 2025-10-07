"use client";

import React from "react";
import AutomateTable from "../AutomateTable";
import { columns, Token } from "./index.d";
import renderColumn from "./columns/renderColumn";
import getTopTrendingTokens from "@/apis/getTopTnedingTokens";
import { useQuery } from "@tanstack/react-query";

const heads = [
  "",
  "Name",
  "Price",
  "Marketcap",
  "Total Volume",
  "Total supply",
  "Price Changes Chart",
  "",
];

const sort: columns[] = ["#", "name", "price", "marketcap", "volume", "supply", "chart", "action"];

export default function TopTrendingTokens() {
  const { data: tokens, isPending } = useQuery<Token[]>({
    queryKey: ["tokens"],
    queryFn: getTopTrendingTokens,
    retry: 0,
  });

  return (
    <div>
      <h2 className="text-3xl font-bold text-center">Top 10 Trending Tokens</h2>

      {!isPending && tokens?.length ? (
        <AutomateTable
          heads={heads}
          data={tokens}
          sort={sort}
          className="mt-4"
          renderItem={renderColumn}
        />
      ) : null}
    </div>
  );
}
