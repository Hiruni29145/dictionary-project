import React, { useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';

import InputField from '../../common/component/InputField/InputField';
import WordCard from '../../component/WordCard/WordCard';

export default function DictionaryPage() {
    const [word, setWord] = useState('');
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    const fetchWord = async () => {
        if (!word.trim()) return;

        try {
            const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en_US/${word}`);
            const json = await res.json();

            if (res.ok) {
                setData(json[0]);
                setError('');
            } else {
                setData(null);
                setError('Word not found. Please try another.');
            }
        } catch (err) {
            setData(null);
            setError('Something went wrong. Please try again later.');
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Typography
                variant="h4"
                align="center"
                gutterBottom
                sx={{
                    color: 'green',

                    fontFamily: '"Dancing Script", cursive',
                    fontWeight: 'bold',
                }}
            >
                Free Dictionary
            </Typography>


            <Box display="flex" gap={2} alignItems="center" mt={4}>
                <InputField
                    label="Enter word"
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                />
                <Button
                    variant="contained"
                    onClick={fetchWord}
                    sx={{
                        height: 56,
                        backgroundColor: 'green',
                        color: 'white',
                        '&:hover': {
                            backgroundColor: 'darkgreen',
                        },
                    }}
                >
                    Search
                </Button>

            </Box>

            {error && (
                <Typography color="error" mt={2}>
                    {error}
                </Typography>
            )}

            {data && (
                <Box mt={4}>
                    <WordCard wordData={data} />
                </Box>
            )}
        </Container>
    );
}
