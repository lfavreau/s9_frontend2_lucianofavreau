import { configureStore } from '@reduxjs/toolkit';
import catalogoReducer from '../features/catalogo/catalogoSlice';

export const store = configureStore({
  reducer: {
    catalogo: catalogoReducer
  }
});
