import React from 'react';
import { Appbar, List, IconButton, Badge } from 'react-native-paper';
import { View, ScrollView } from 'react-native';
import { CATEGORIAS } from '../datos/productos.jsx';
import { usarCarrito } from '../contexto/CarritoContexto.jsx';

export default function InicioPantalla({ navigation }) {
  const { productos } = usarCarrito();

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Tienda de Accesorios" />
        <View style={{ marginRight: 16 }}>
          <IconButton
            icon="cart"
            onPress={() => navigation.navigate('Carrito')}
          />
          <Badge style={{ position: 'absolute', top: 5, right: 5 }}>
            {productos.length}
          </Badge>
        </View>
      </Appbar.Header>

      <ScrollView>
        {CATEGORIAS.map((c) => (
          <List.Item
            key={c}
            title={c}
            description={`Ver productos de ${c}`}
            left={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => navigation.navigate('Categoria', { categoria: c })}
          />
        ))}
      </ScrollView>
    </View>
  );
}
