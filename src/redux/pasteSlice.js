import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-hot-toast';

const initialState = {
  pastes: localStorage.getItem('pastes')
    ? JSON.parse(localStorage.getItem('pastes'))
    : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
   addToPastes: (state, action) => {
     const paste= action.payload;
     const existingPaste = state.pastes.find((p) => p._id === paste._id);
      if (existingPaste) {
        toast.error("Paste with this ID already exists!");
        return;
      }
      state.pastes.push(paste);
      localStorage.setItem('pastes', JSON.stringify(state.pastes))
      toast("Paste saved successfully");
    },
    updateToPastes: (state, action) => {
      const paste= action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id);
      if (index >=0) {
        state.pastes[index] = paste;
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast("Paste updated successfully");
      } 
    },
    resetAllPastes: (state) => {
      state.pastes = []
      localStorage.setItem('pastes', JSON.stringify(state.pastes))
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;
      console.log("Removing paste with ID:", pasteId);
      const index = state.pastes.findIndex((paste) => paste._id === pasteId);
      if (index >= 0) {
        state.pastes.splice(index, 1);
        localStorage.setItem('pastes', JSON.stringify(state.pastes));
        toast("Paste removed successfully");
      } else {
        console.warn("Paste with ID not found:", pasteId);
      }
    },

  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions

export default pasteSlice.reducer