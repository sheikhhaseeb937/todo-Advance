import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

//types
export type todo = {
    id: number,
    text: string,
    completed: boolean
}

   type TodoState = {
  list: todo[];
}; 


const initialstate: TodoState = {
  list: [],
}

const addTodofunc = (state:TodoState,action: PayloadAction<string>)=>{
const newtodo:todo = {
    id: Date.now(),
    text: action.payload,
    completed: false
};
state.list.push(newtodo)                
};

const deteleTodoFunc = (state:TodoState,action: PayloadAction<number>)=>{

    state.list = state.list.filter((todo)=> todo.id !== action.payload);
};

const edittodofunc = (state:TodoState,action:PayloadAction<{id:number,text:string}>)=>{
    const {id,text} = action.payload;
    const existingtodo = state.list.find((todo)=> todo.id === id);
    if(existingtodo){
        existingtodo.text = text;
    }

};
const toggolefunc = (state:TodoState,action:PayloadAction<{id:number}>)=>{
const {id} = action.payload;
    const statusChange = state.list.find((todo)=>todo.id === id);
    if(statusChange){
        statusChange.completed = !statusChange.completed
    }
}



export const createTodo = createSlice({
    name: 'todo',
    initialState: initialstate,
    reducers: {
addTodo: addTodofunc,
deleteTodo: deteleTodoFunc,
editTodo: edittodofunc,
toggleStatus: toggolefunc
    }
})

export const {addTodo,deleteTodo,editTodo,toggleStatus} = createTodo.actions;
export default createTodo.reducer;