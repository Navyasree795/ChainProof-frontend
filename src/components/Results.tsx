
import React from 'react';
import { Typography, Paper, Link } from '@mui/material';

const Results: React.FC<{ cid: string }> = ({ cid }) => {
  const ipfsGateway = 'https://ipfs.io/ipfs/';

  return (
    <Paper elevation={3} style={{ padding: '20px', marginTop: '20px' }}>
      <Typography variant="h6">Verification Result</Typography>
      <Typography>IPFS CID: {cid}</Typography>
      <Link href={`${ipfsGateway}${cid}`} target="_blank" rel="noopener noreferrer">
        View File on IPFS
      </Link>
    </Paper>
  );
};

export default Results;
