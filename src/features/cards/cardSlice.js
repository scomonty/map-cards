import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchLocations = createAsyncThunk(
  "map/fetchLocations",
  async () => {
    const res = await fetch(`https://cdn.urbansdk.com/exampledata/samples.json`);

    if (!res.ok) throw new Error("Failed to fetch");

    return res.json();
  },
);

const saved = localStorage.getItem("filters");

const cardSlice = createSlice({
  name: "map",
  initialState: {
    data: [],
    loading: true,
    error: null,
    filters: saved ? JSON.parse(saved) : {
      search: "",
      type: "",
      subLabels: [],
    }
  },
  reducers: {
    setFilters(state, action) {
      state.filters = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLocations.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchLocations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setFilters } = cardSlice.actions;
export default cardSlice.reducer;
