import { createSlice } from "@reduxjs/toolkit";

const hcpSlice = createSlice({
    name: "hcp",
    initialState: {
        list: [],
    },
    reducers: {
        setHCPs(state, action) {
            state.list = action.payload;
        },
    },
});

export const { setHCPs } = hcpSlice.actions;

export default hcpSlice.reducer;