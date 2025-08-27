import { View, Image, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { router } from 'expo-router';

export default function Bienvenida() {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={require('../assets/logo.png')} style={styles.logo} />

      {/* Texto de bienvenida */}
      <Text variant="headlineMedium" style={styles.titulo}>
        Bienvenido
      </Text>
      <Text style={styles.subtitulo}>
        Aquí puede encontrar todo en accesorios para tu celular
      </Text>

      {/* Botón para empezar */}
      <Button
        mode="contained"
        onPress={() => router.push('/')}
        style={styles.btn}
      >
        Empezar
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
 logo: {
  width: 200,        
  height: 200,        
  marginBottom: 40,
  borderRadius: 100,  
  borderWidth: 3,      
  borderColor: '#2493c68c', 
  resizeMode: 'cover' 
},
  subtitulo: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#666'
  },
  btn: {
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#24a6c6ff'
  }
});
