import { Button } from "@/components/ui/button";
import translate from "@/lib/translate";

export default function ActionBuyToken() {
  return <Button variant="secondary">{translate("buyTokens")}</Button>;
}
