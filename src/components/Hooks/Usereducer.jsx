import React from 'react'
import { useReducer } from 'react'
import {Container,Typography,Button} from '@mui/material';

function Usereducer() {
    const initialstate = [];

    const reducer = (state, action) => {
        switch (action.type) {
            case "Add_todo":
                return [...state, action.payload];
            case "Toggle_todo":
                return state;
            case "Delete_todo":
                return state;
            default:
                return state;
        }
    }

    const [todos, dispatch] = useReducer(reducer, initialstate);

    return (
        <>
        <Container>
            <Typography>
                Todo Lost with UseReduce
            </Typography>

            <Button variant='contained' color='primary' onClick={addTodo}>
                Add_Todo
            </Button>

            <Button variant='Outlined'color='secondary' onClick={()=> todos[0] && dispatch({type:"Toggle_todo",payload: todos [0].id})}>
                Toggle First Todo
            </Button>

            <Button variant='outlined' color='error' onClick={()=> todos[0] && dispatch({type:"Delete_todo",payload: todos[0].id})}>
                Delete_Todo
            </Button>


        </Container>
        


        </>
    )
}

export default Usereducer


