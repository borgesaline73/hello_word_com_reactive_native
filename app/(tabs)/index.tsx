import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {

  const [mensagem, setMensagem] = useState("");

  return (
    <View style={styles.container}>
      
      <Button
        title="Clique aqui"
        onPress={() => setMensagem("Hello World com Reactive Native")}
      />

      <Text style={styles.text}>{mensagem}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    marginTop: 20,
    fontSize: 24,
  },
});