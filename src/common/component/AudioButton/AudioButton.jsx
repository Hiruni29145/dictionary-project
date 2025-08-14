import React from 'react';
import { IconButton } from '@mui/material';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

export default function AudioButton({ audioUrl }) {
    const playAudio = () => {
        new Audio(audioUrl).play();
    };

    return (
        <IconButton onClick={playAudio} color="success">
            <VolumeUpIcon />
        </IconButton>
    );
}
