import { TextField } from '@mui/material';
import React from 'react';


export default function InputField({ label, value, onChange }) {
  return (
    <TextField
    label={label}
      variant="outlined"
      fullWidth
      value={value}
      onChange={onChange}
      />
  );
}
