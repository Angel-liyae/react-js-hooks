import React, { useRef } from 'react'
import { Typography, Button, Box, TextField } from '@mui/material'

function Useref() {

    const inputRef = useRef()

    const refFun = () => {
        inputRef.current.value = 'This is a useRef content'
        inputRef.current.focus();

    }

    return (
        <>
            <Typography variant='h4' align='center' mt={5} gutterBottom>
                Click the button to focus and populate the text field.
            </Typography>

            <Box textAlign='center'>
                <Button variant='outlined' onClick={refFun}>
                    ACTION
                </Button>
            </Box>

            <Box textAlign='center' mt={5} >
                <TextField variant='filled' inputRef={inputRef} />
            </Box>
        </>
    )
}

export default Useref