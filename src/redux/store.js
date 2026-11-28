import { configureStore } from '@reduxjs/toolkit';
import resumeReducer from './resumeSlice';

// Auto-save middleware to synchronize Redux state to localStorage
const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  if (action.type?.startsWith('resume/')) {
    try {
      const state = store.getState();
      localStorage.setItem('resumecraft_active_resume', JSON.stringify(state.resume));
    } catch (e) {
      console.error('Failed to sync Redux state to local storage', e);
    }
  }
  return result;
};

export const store = configureStore({
  reducer: {
    resume: resumeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(localStorageMiddleware),
});

export default store;
