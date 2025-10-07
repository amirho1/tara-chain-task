interface Props {
  price: number | null;
}

export default function Dollar({ price }: Props) {
  return price ? `$${price.toLocaleString("en-US")}` : "--";
}
