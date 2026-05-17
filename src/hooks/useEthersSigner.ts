"use client";

import { useEffect, useState } from "react";
import { useWalletClient } from "wagmi";
import { BrowserProvider, JsonRpcSigner, type Eip1193Provider } from "ethers";

export function useEthersSigner(): JsonRpcSigner | undefined {
  const { data: walletClient } = useWalletClient();
  const [signer, setSigner] = useState<JsonRpcSigner | undefined>();

  useEffect(() => {
    if (!walletClient) {
      setSigner(undefined);
      return;
    }
    const { account, chain, transport } = walletClient;
    const network = { chainId: chain.id, name: chain.name };
    const provider = new BrowserProvider(transport as Eip1193Provider, network);
    provider
      .getSigner(account.address)
      .then(setSigner)
      .catch(() => setSigner(undefined));
  }, [walletClient]);

  return signer;
}
