import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import TerceiroTexto from './Terceiro_Texto';

export default function SegundoTexto() {
  return (
    <View>
      <Text>Meu segundo texto!</Text>
      <TerceiroTexto/>
    </View>
  );
}