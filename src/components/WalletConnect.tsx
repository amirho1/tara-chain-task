"use client";

import { useAccount, useConnect, useDisconnect, useBalance } from "wagmi";
import { bsc, bscTestnet } from "wagmi/chains";
import { Button } from "./ui/button";
import translate from "@/lib/translate";

export function WalletConnect() {
  const { address, isConnected, chain } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const { data: balance, isLoading: balanceLoading } = useBalance({
    address,
    query: {
      enabled: isConnected && chain?.id === bsc.id,
    },
  });

  const handleConnect = async () => {
    try {
      connect({
        connector: connectors[0],
        chainId: bsc.id,
      });
    } catch (error) {
      console.error("Connection failed:", error);
    }
  };

  if (!isConnected) {
    return (
      <Button onClick={handleConnect} className="connect-button">
        Connect Wallet
      </Button>
    );
  }
  return (
    <div className="flex gap-4 items-center h-10">
      <p className="text-secondary-foreground py-2 px-4 flex gap-2 border-r border-secondary-foreground ">
        <span>{translate("currentBNBBalance")}:</span>

        {balanceLoading
          ? "Loading..."
          : balance
          ? `${Number(balance.formatted).toFixed(4)} ${balance.symbol}`
          : "0 BNB"}
      </p>

      <div>
        <Button variant="secondary" onClick={() => disconnect()}>
          {translate("signOut")}
        </Button>
      </div>
    </div>
  );
}
