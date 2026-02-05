import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  expandedProjectRows: {},
  message: null, // { type: 'info'|'error'|'success', text: string }
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleRow: (state, action) => {
      const projectId = action.payload;
      state.expandedProjectRows[projectId] = !state.expandedProjectRows[projectId];
    },
    collapseAllRows: (state) => {
      state.expandedProjectRows = {};
    },
    showMessage: (state, action) => {
      state.message = action.payload;
    },
    clearMessage: (state) => {
      state.message = null;
    },
  },
});

export const { toggleRow, collapseAllRows, showMessage, clearMessage } = uiSlice.actions;

export const selectExpandedProjectRows = (state) => state.ui.expandedProjectRows;
export const selectMessage = (state) => state.ui.message;

export default uiSlice.reducer;
