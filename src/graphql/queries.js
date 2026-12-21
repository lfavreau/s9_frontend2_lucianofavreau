import { gql } from '@apollo/client';

export const CONSULTAR_LIBRO = gql`
  query DetalleLibro($id: ID!) {
    libro(id: $id) {
      id
      titulo
      autor
      isbn
      referencia
      portada
      archivoPortada
      genero
      anio
      sinopsis
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestamosActivos {
        id
        fechaPrestamo
        fechaDevolucion
        usuario {
          id
          nombre
          numeroSocio
        }
      }
    }
  }
`;

export const CONSULTAR_USUARIOS = gql`
  query ListadoUsuarios {
    usuarios {
      id
      nombre
      numeroSocio
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`;

export const CONSULTAR_USUARIO = gql`
  query DetalleUsuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      numeroSocio
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        libro {
          id
          titulo
          autor
          isbn
          genero
        }
      }
    }
  }
`;
