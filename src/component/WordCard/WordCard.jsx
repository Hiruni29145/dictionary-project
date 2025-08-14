import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

export default function WordCard({ wordData }) {
    if (!wordData) return null;

    const meaning = wordData.meanings[0];
    const definition = meaning.definitions[0];
    const audio = wordData.phonetics.find(p => p.audio)?.audio;

    return (
        <>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
                {wordData.word}
            </Typography>
            {audio && <audio controls src={audio} />}

            <Card variant="outlined" sx={{ mt: 2, p: 2 }}>
                <Typography color="green" fontWeight="bold">Part of Speech:</Typography>
                <Typography>{meaning.partOfSpeech}</Typography>

                <Typography color="green" fontWeight="bold" mt={2}>Definitions:</Typography>
                <Typography>{definition.definition}</Typography>

                {definition.example && (
                    <>
                        <Typography color="green" fontWeight="bold" mt={2}>Example:</Typography>
                        <Typography>{definition.example}</Typography>
                    </>
                )}
            </Card>
        </>
    );
}
