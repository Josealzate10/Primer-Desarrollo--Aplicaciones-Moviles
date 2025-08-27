import React from 'react';
import { Card, Button, Text } from 'react-native-paper';
import { View } from 'react-native';

export default function ItemProducto({ producto, alAgregar }) {
  return (
    <Card style={{ marginBottom: 12 }}>
      <Card.Cover source={{ uri: producto.imagen }} />
      <Card.Content>
        <Text variant="titleMedium">{producto.nombre}</Text>
        <Text variant="bodySmall">Ref: {producto.referencia}</Text>
        <Text variant="bodyMedium">${producto.precio}</Text>
      </Card.Content>
      <Card.Actions>
        <Button onPress={() => alAgregar(producto)}>Añadir al carrito</Button>
      </Card.Actions>
    </Card>
  );
}
