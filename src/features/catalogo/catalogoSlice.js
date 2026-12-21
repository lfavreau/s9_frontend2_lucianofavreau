import { createSlice } from '@reduxjs/toolkit';

const estadoInicial = {
  genero: 'Todos',
  busqueda: ''
};

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState: estadoInicial,
  reducers: {
    cambiarGenero: (state, action) => {
      state.genero = action.payload;
    },
    cambiarBusqueda: (state, action) => {
      state.busqueda = action.payload;
    },
    reiniciarFiltros: () => estadoInicial
  }
});

export const { cambiarGenero, cambiarBusqueda, reiniciarFiltros } = catalogoSlice.actions;
export const seleccionarFiltros = (state) => state.catalogo;
export default catalogoSlice.reducer;
