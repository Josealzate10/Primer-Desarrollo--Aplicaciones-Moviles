import * as React from 'react';
import { useState, useMemo, useRef, useEffect } from 'react';
import {
  Appbar,
  List,
  IconButton,
  Badge,
  Searchbar,
  Snackbar,
  Button,
  Card,
  Text,
} from 'react-native-paper';
import { View, ScrollView, Image, Animated } from 'react-native';
import { CATEGORIAS, PRODUCTOS } from '../src/datos/productos.jsx';
import portada from '../assets/portada_tienda.png';

export default function App() {
  const [pantalla, setPantalla] = useState('categorias');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [snack, setSnack] = useState({ visible: false, texto: '' });

  // Animación del título
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Filtrar productos según categoría y búsqueda
  const productosFiltrados = useMemo(() => {
    if (!categoriaSeleccionada) return [];
    let data = PRODUCTOS.filter((p) => p.categoria === categoriaSeleccionada);
    if (busqueda.trim()) {
      const q = busqueda.toLowerCase();
      data = data.filter(
        (p) =>
          p.nombre.toLowerCase().includes(q) ||
          p.referencia.toLowerCase().includes(q)
      );
    }
    return data;
  }, [categoriaSeleccionada, busqueda]);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => [...prev, producto]);
    setSnack({ visible: true, texto: `${producto.nombre} añadido al carrito` });
  };

  const limpiarCarrito = () => setCarrito([]);
  const total = carrito.reduce((sum, p) => sum + p.precio, 0);

  return (
    <View style={{ flex: 1 }}>
      {/* Barra superior */}
      <Appbar.Header>
        {pantalla !== 'categorias' && (
          <Appbar.BackAction onPress={() => setPantalla('categorias')} />
        )}
        <Appbar.Content
          title={
            pantalla === 'categorias'
              ? 'Categorías'
              : pantalla === 'productos'
              ? categoriaSeleccionada
              : 'Mi Carrito'
          }
        />
        <View style={{ marginRight: 16 }}>
          <IconButton icon="cart" onPress={() => setPantalla('carrito')} />
          <Badge style={{ position: 'absolute', top: 5, right: 5 }}>
            {carrito.length}
          </Badge>
        </View>
      </Appbar.Header>

      {/* Pantalla de categorías */}
      {pantalla === 'categorias' && (
        <ScrollView>
          {/* 👇 Título animado */}
          <Animated.Text
            style={{
              fontSize: 28,
              fontWeight: 'bold',
              textAlign: 'center',
              marginTop: 20,
              color: '#000000ff',
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            Accesorios de Celulares
          </Animated.Text>

          {/* Imagen portada */}
          <View style={{ alignItems: 'center', marginVertical: 16 }}>
            <Image
              source={portada}
              style={{ width: '95%', height: 180, borderRadius: 10 }}
              resizeMode="cover"
            />
          </View>

          {/* Lista de categorías */}
          {CATEGORIAS.map((c) => (
            <List.Item
              key={c}
              title={c}
              description={`Ver productos de ${c}`}
              left={(props) => <List.Icon {...props} icon="chevron-right" />}
              onPress={() => {
                setCategoriaSeleccionada(c);
                setPantalla('productos');
              }}
            />
          ))}
        </ScrollView>
      )}

      {/* Pantalla de productos */}
      {pantalla === 'productos' && (
        <View style={{ flex: 1 }}>
          <View style={{ padding: 12 }}>
            <Searchbar
              placeholder={`Buscar en ${categoriaSeleccionada}...`}
              value={busqueda}
              onChangeText={setBusqueda}
            />
          </View>
          <ScrollView style={{ padding: 12 }}>
            {productosFiltrados.map((p) => (
              <Card key={p.id} style={{ marginBottom: 12 }}>
                <Image
                  source={{ uri: p.imagen }}
                  style={{ width: 200, height: 200, alignSelf: 'center', marginVertical: 10 }}
                  resizeMode="contain"
                 />
                <Card.Content>
                  <Text variant="titleMedium">{p.nombre}</Text>
                  <Text variant="bodySmall">Ref: {p.referencia}</Text>
                  <Text variant="bodyMedium">${p.precio.toLocaleString('es-CO')}</Text>

                </Card.Content>
                <Card.Actions>
                  <Button onPress={() => agregarAlCarrito(p)}>
                    Añadir al carrito
                  </Button>
                </Card.Actions>
              </Card>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Pantalla de carrito */}
      {pantalla === 'carrito' && (
        <View style={{ flex: 1 }}>
          <ScrollView>
            {carrito.length === 0 ? (
              <List.Item title="El carrito está vacío" />
            ) : (
              carrito.map((p, i) => (
                <List.Item
                  key={i}
                  title={p.nombre}
                  description={`Ref: ${p.referencia} - $${p.precio.toLocaleString('es-CO')}`}
                  left={(props) => <List.Icon {...props} icon="cart" />}
                />
              ))
            )}
          </ScrollView>
          {carrito.length > 0 && (
            <View style={{ padding: 12 }}>
              <Text variant="titleMedium">Total: ${total.toLocaleString('es-CO')}</Text>
              <Button
                mode="contained"
                style={{ marginTop: 8 }}
                onPress={() =>
                  setSnack({ visible: true, texto: 'Compra realizada con éxito 🎉' })
                }
              >
                Comprar
              </Button>
              <Button
                mode="outlined"
                style={{ marginTop: 8 }}
                onPress={limpiarCarrito}
              >
                Vaciar carrito
              </Button>
            </View>
          )}
        </View>
      )}

      {/* Snackbar */}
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
