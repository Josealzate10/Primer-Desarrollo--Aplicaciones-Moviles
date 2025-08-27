import React from 'react';
import { Appbar, List, Button } from 'react-native-paper';
import { View, ScrollView } from 'react-native';
import { usarCarrito } from '../contexto/CarritoContexto.jsx';

export default function CarritoPantalla({ navigation }) {
  const { productos, limpiar } = usarCarrito();

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Mi Carrito" />
      </Appbar.Header>

      <ScrollView>
        {productos.length === 0 ? (
          <List.Item title="El carrito está vacío" />
        ) : (
          productos.map((p, i) => (
            <List.Item
              key={i}
              title={p.nombre}
              description={`Ref: ${p.referencia} - $${p.precio}`}
              left={(props) => <List.Icon {...props} icon="cart" />}
            />
          ))
        )}
      </ScrollView>

      {productos.length > 0 && (
        <View style={{ padding: 12 }}>
          <Button mode="contained" onPress={limpiar}>
            Vaciar carrito
          </Button>
        </View>
      )}
    </View>
  );
}
