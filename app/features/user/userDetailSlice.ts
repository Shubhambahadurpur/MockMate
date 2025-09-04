import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    name: '',
    email: '',
    imageUrl: '',
    userId: ''
}

export const userDetailSlice = createSlice({
    name: 'userDetail',
    initialState,
    reducers: {
        addDetails: (state, action) => {
            state.name = action.payload.name,
            state.email = action.payload.email,
            state.imageUrl = action.payload.imageUrl,
            state.userId = action.payload.userId
        },
        clearDetails: (state, action) => {
            state.name = "",
            state.email = "",
            state.imageUrl = "",
            state.userId = ""
        }
    }
})

export const { addDetails, clearDetails } = userDetailSlice.actions;

export default userDetailSlice.reducer;