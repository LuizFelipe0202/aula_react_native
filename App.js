import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import SegundoTexto from './Segundo_Texto';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.visao_borda}>
      <Text style={styles.texto}>Meu primeiro APP!</Text>
      </View>
      <SegundoTexto/>
      <Button title='Goze Batman' onPress={() => alert('VAI CORINGA!!!')}/>
      <StatusBar style="auto" />
    </View>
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
