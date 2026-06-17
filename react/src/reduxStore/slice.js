// src/redux/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from '../axiosInstance/axios';

// Thunk to fetch user details
export const fetchUserDetails = createAsyncThunk(
    "user/fetchDetails",
    async (_,{rejectWithValue}) => {
        try {
            const response = await axiosInstance.get("/user_details/");
            return response.data;
        } catch (err) {
            return rejectWithValue(err.response?.data || "Error fetching user");
        }
    }
);

const userSlice = createSlice({
    name: "user",
    initialState: {
        loading: false,
        user: null,
        error: null,
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchUserDetails.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUserDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(fetchUserDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export default userSlice.reducer;
