import React, { useState } from 'react';

const Verification: React.FC = () => {
  const [proofId, setProofId] = useState('');

  const handleVerify = () => {
    // Logic to verify proof on Aptos
    console.log('Verifying proof:', proofId);
  };

  return (
    <div>
      <h2>Verification</h2>
      <input
        type="text"
        placeholder="Enter Proof ID"
        value={proofId}
        onChange={(e) => setProofId(e.target.value)}
      />
      <button onClick={handleVerify}>Verify Proof</button>
    </div>
  );
};

export default Verification;