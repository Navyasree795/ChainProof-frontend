import React, { useState } from 'react';

const WalletConnect: React.FC = () => {
  const [connected, setConnected] = useState(false);
  const [account, setAccount] = useState<string | null>(null);

  const connectWallet = async () => {
    // Logic to connect to Aptos wallet
    setConnected(true);
    setAccount('0x1234567890abcdef'); // Replace with actual account
  };

  return (
    <div>
      <h2>Wallet Connection</h2>
      {connected ? (
        <p>Connected Account: {account}</p>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
};

export default WalletConnect;