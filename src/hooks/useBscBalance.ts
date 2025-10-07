import { useBalance } from "wagmi";
import { bsc } from "wagmi/chains";
import { useAccount } from "wagmi";

export function useBscBalance() {
  const { address, chain } = useAccount();

  const isBscNetwork = chain?.id === bsc.id;

  const balanceQuery = useBalance({
    address,
    query: {
      enabled: !!address && isBscNetwork,
      refetchInterval: 10000,
    },
  });

  return {
    balance: balanceQuery.data,
    isLoading: balanceQuery.isLoading,
    error: balanceQuery.error,
    isOnBscNetwork: isBscNetwork,
    formattedBalance: balanceQuery.data
      ? `${Number(balanceQuery.data.formatted).toFixed(4)} ${balanceQuery.data.symbol}`
      : "0 BNB",
  };
}
