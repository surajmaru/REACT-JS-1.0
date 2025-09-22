import { createSlice, nanoid } from '@reduxjs/toolkit';

// nanoid:- it just generates unique id's.


const initialState = {
    todos: [{
        id:nanoid(),
        text: "Manange your todo's with SURAJ"
    }]
}


export const todoSlice = createSlice({
    name: "todo", // this is slice name
    initialState, // slice initial state
    reducers: {   // local renders  
        addTodo: (state,action)=>{ 
            //The function takes two arguments:

            // state: the current state of the slice (e.g. the current list of todos)

            // action: an object with a .payload that holds any data you sent

            const todo= {
                
                    id:nanoid(),
                    text: action.payload
                
            }
            state.todos.push(todo)

        },
        removeTodo: (state,action )=>{
            state.todos = state.todos.filter((todo)=> todo.id !== action.payload)
        },

    }
})

export const {addTodo,removeTodo}= todoSlice.actions

export default todoSlice.reducer