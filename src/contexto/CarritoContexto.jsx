import React, { createContext, useContext, useState } from 'react';

const CarritoContexto = createContext();

export const CarritoProvider = ({ children }) => {
  const [productos, setProductos] = useState([]);

  const agregar = (producto) => {
    setProductos((prev) => [...prev, producto]);
  };

  const limpiar = () => setProductos([]);

  return (
    <CarritoContexto.Provider value={{ productos, agregar, limpiar }}>
      {children}
    </CarritoContexto.Provider>
  );
};

export const usarCarrito = () => useContext(CarritoContexto);
