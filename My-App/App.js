import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MoviesScreen } from './components/tpPantalla1';
import { MoviesScreen2 } from './components/tpPantalla2';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.tituloText}>Pantalla principal</Text>

      {/* Botón personalizado */}
      <TouchableOpacity
        style={styles.button}   // 👈 usa la clase
        onPress={() => navigation.navigate('Movies')}
      >
        <Text style={styles.buttonText}>Pelicula🧙‍♂️</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Inicio" component={HomeScreen} />
        <Stack.Screen name="Movies" component={MoviesScreen} />
        <Stack.Screen name="tpPantalla2" component={MoviesScreen2} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1636ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {   // 👈 lo renombré a minúscula (por convención)
    backgroundColor: "#6200EE",
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
  },
  tituloText: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#FFF",
  },
});
