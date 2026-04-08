import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import SegundoTexto from './Segundo_Texto';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './Componentes/HomeScreen';
import PerfilScreen from './Componentes/Perfil.Screen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
<NavigationContainer>
  <Stack.Navigator initialRouteName = "Home">
    <Stack.Screen name="Home" component={HomeScreen}/>
    <Stack.Screen name="Perfil" component = {PerfilScreen}/>
    </Stack.Navigator>
</NavigationContainer>
  );
}

const styles = StyleSheet.create({
  texto: {
    color: 'blue'
  },

  visao_borda: {
  borderWidth: 2,
  borderColor: 'red',
  borderRadius: 25,
  },

  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


    /*<View style={styles.container}>
      <View style={styles.visao_borda}>
      <Text style={styles.texto}>Meu primeiro APP!</Text>
      </View>
      <SegundoTexto/>
      <Button title='Goze Batman' onPress={() => alert('VAI CORINGA!!!')}/>
      <StatusBar style="auto" />
    </View>*/