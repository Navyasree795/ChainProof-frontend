
import React from 'react';
import WalletConnect from './components/WalletConnect';
import FileUpload from './components/FileUpload';
import ProofDisplay from './components/ProofDisplay';
import Verification from './components/Verification';

const App: React.FC = () => {
  return (
    <div>
      <h1>ChainProof dApp</h1>
      <WalletConnect />
      <hr />
      <FileUpload />
      <hr />
      <ProofDisplay />
      <hr />
      <Verification />
    </div>
  );
};

export default App;
