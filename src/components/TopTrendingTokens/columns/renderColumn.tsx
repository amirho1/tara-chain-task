import { RenderItemProps } from "@/components/AutomateTable";
import { Token, columns } from "../index.d";
import Name from "./Name";
import Price from "./Price";
import Dollar from "./Dollar";
import { Sparklines, SparklinesCurve, SparklinesLine } from "react-sparklines";

import ActionBuyToken from "./ActionBuyToken";
import formatCompact from "@/lib/formatCompact";

export default function renderColumn({
  item: {
    image,
    name,
    symbol,
    current_price,
    market_cap,
    total_volume,
    total_supply,
    sparkline_in_7d,
    price_change_percentage_24h,
  },
  key,
  index,
}: RenderItemProps<Token, columns>) {
  switch (key) {
    case "#":
      return index + 1;
    case "name":
      return <Name avatarURL={image} name={name} symbol={symbol} />;
    case "price":
      return <Price price={current_price} priceChange24Percent={price_change_percentage_24h} />;
    case "marketcap":
      return <Dollar price={market_cap} />;
    case "volume":
      return formatCompact(total_volume);
    case "supply":
      return <Dollar price={total_supply} />;
    case "chart":
      return (
        <Sparklines data={sparkline_in_7d.price} limit={5} width={100} height={28} margin={5}>
          <SparklinesLine color="#68DF7E" />
          <SparklinesCurve color="#58C16D80" />
        </Sparklines>
      );

    case "action":
      return <ActionBuyToken />;
    default:
      return null;
  }
}
