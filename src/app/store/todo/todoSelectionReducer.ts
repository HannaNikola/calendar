import { deleteManyTodosApi, deleteTodoApi } from "@/app/api/todoApi";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type SelectionState = { selected: Record<string, true> };

const initialState: SelectionState = {selected: {}};

const todoSelectionSlice = createSlice({
    name: "todoSelection",
    initialState,
    reducers: {
        toggleSelected(state, {payload:id}: PayloadAction<string>){
            if(state.selected[id]) delete state.selected[id];
                else state.selected[id]= true;
        },
        selectMany(state, { payload: ids }: PayloadAction<string[]>) {
      ids.forEach((id) => {
        state.selected[id] = true;
      });
    },
        unselectMany(state, {payload: ids}:PayloadAction<string[]>){
            ids.forEach((id)=>{
                delete state.selected[id]
            })
        },
        clearSelection(state){
            state.selected = {}
        },
    },
    extraReducers:(builder)=>{
        builder
        .addCase(deleteManyTodosApi.fulfilled, (state, {payload})=>{
            payload.forEach((id)=>{
                delete state.selected[id];
            });
        })
        .addCase(deleteTodoApi.fulfilled, (state, {payload})=>{
            delete state.selected[payload.id]
        })
        
    }
})