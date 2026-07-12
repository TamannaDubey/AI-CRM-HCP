import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/authSlice";
import hcpReducer from "../features/hcpSlice";
import interactionReducer from "../features/interactionSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        hcp: hcpReducer,
        interaction: interactionReducer,
    },
});