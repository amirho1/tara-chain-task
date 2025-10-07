import { createConfig, http } from "wagmi";
import { bsc, bscTestnet } from "wagmi/chains";
import { metaMask, walletConnect } from "wagmi/connectors";

export const config = createConfig({
  chains: [bsc, bscTestnet],
  connectors: [
    metaMask(),
    walletConnect({
      projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
    }),
  ],
  transports: {
    [bsc.id]: http("https://bsc-dataseed.binance.org/"),
    [bscTestnet.id]: http("https://data-seed-prebsc-1-s1.binance.org:8545/"),
  },
  ssr: true,
});

export const isBscNetwork = (chainId: number) => chainId === bsc.id || chainId === bscTestnet.id;

declare module "wagmi" {
  interface Register {
    config: typeof config;
  }
}
