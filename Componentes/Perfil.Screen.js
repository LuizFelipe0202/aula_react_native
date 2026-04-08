import React from 'react';
import {View, Text, Button, StyleSheet} from "react-native"

function PerfilScreen(){
    return (
        <View style={styles.container}>
            <Text>Perfil Screen</Text>
            <Text>Seja bem-vindo</Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
})

export default PerfilScreen;