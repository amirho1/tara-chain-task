import { ChevronUp, ChevronDown } from "lucide-react";
import Dollar from "./Dollar";
import { cn } from "@/lib/utils";

interface Props {
  price: number;
  priceChange24Percent: number;
}

function PriceChange({ priceChange24Percent }: { priceChange24Percent: number }) {
  const isPositive = priceChange24Percent > 0;

  return (
    <div
      className={cn(
        "text-xs inline-flex items-center gap-1 rounded px-2 py-0.5 ",
        isPositive ? "text-primary bg-price-change" : "text-red-400 bg-red-900/30"
      )}
    >
      {isPositive ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      <span className="text-xs">{isPositive ? "+" : ""}{priceChange24Percent.toFixed(1)}%</span>
    </div>
  );
}

export default function Price({ price, priceChange24Percent }: Props) {
  return (
    <div className="flex gap-1">
      <div className="text-sm font-semibold">
        <Dollar price={price} />
      </div>

      <PriceChange priceChange24Percent={priceChange24Percent} />
    </div>
  );
}
