import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Props {
  name: string;
  avatarURL: string;
  symbol: string;
}

export default function Name({ name, symbol, avatarURL }: Props) {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="w-11 h-11">
        <AvatarImage src={avatarURL} />
        <AvatarFallback>{name}</AvatarFallback>
      </Avatar>
      <div className="text-left">
        <div className="text-sm font-semibold ">{symbol?.toUpperCase()}</div>
        <div className="text-xs ">{name}</div>
      </div>
    </div>
  );
}
