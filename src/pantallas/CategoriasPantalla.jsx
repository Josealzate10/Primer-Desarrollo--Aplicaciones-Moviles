import React, { useState, useMemo } from 'react';
import { Appbar, Searchbar, Snackbar } from 'react-native-paper';
import { View, ScrollView } from 'react-native';
import { PRODUCTOS } from '../datos/productos.jsx';
import ItemProducto from '../componentes/ItemProducto.jsx';
import { usarCarrito } from '../contexto/CarritoContexto.jsx';

export default function CategoriaPantalla({ route, navigation }) {
  const { categoria } = route.params;
  const { agregar } = usarCarrito();
  const [busqueda, setBusqueda] = useState('');
  const [snack, setSnack] = useState({ visible: false, texto: '' });

  const filtrados = useMemo(() => {
    let data = PRODUCTOS.filter((p) => p.categoria === categoria);
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase();
      data = data.filter(
        (p) =>
          p.nombre.toLowerCase().includes(q) ||
          p.referencia.toLowerCase().includes(q)
      );
    }
    return data;
  }, [busqueda, categoria]);

  const alAgregar = (p) => {
    agregar(p);
    setSnack({ visible: true, texto: `${p.nombre} añadido al carrito` });
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={categoria} />
      </Appbar.Header>

      <View style={{ padding: 12 }}>
        <Searchbar
          placeholder={`Buscar en ${categoria}...`}
          value={busqueda}
          onChangeText={setBusqueda}
        />
      </View>

      <ScrollView style={{ padding: 12 }}>
        {filtrados.map((p) => (
          <ItemProducto key={p.id} producto={p} alAgregar={alAgregar} />
        ))}
      </ScrollView>

      <Snackbar
        visible={snack.visible}
        onDismiss={() => setSnack({ visible: false, texto: '' })}
        duration={1800}
        action={{ label: 'OK', onPress: () => {} }}
      >
        {snack.texto}
      </Snackbar>
    </View>
  );
}
