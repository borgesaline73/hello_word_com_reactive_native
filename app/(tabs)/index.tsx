import React, { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {

  const [mensagem, setMensagem] = useState("");

  function mostrarMensagem() {
    setMensagem("Hello World - React Native\nAplicação multiplataforma usando JavaScript");
  }

  return (
    <View style={styles.container}>

      <Button
        title="Mostrar mensagem"
        onPress={mostrarMensagem}
      />

      <Text style={styles.texto}>
        {mensagem}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5'
  },

  texto: {
    marginTop: 20,
    fontSize: 22,
    textAlign: 'center'
  }

});