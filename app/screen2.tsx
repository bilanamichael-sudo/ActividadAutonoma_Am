import { useState } from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import NumeroInput from "@/components/NumeroInput";

export default function Screen2() {
  const [numero1, setNumero1] = useState("");
  const [numero2, setNumero2] = useState("");
  const [resultado, setResultado] = useState("");

  const dividir = () => {
    if (numero1.trim() === "" || numero2.trim() === "") {
      setResultado("Ingrese los dos números");
      return;
    }

    const n1 = Number(numero1);
    const n2 = Number(numero2);

    if (isNaN(n1) || isNaN(n2)) {
      setResultado("Ingrese valores numéricos válidos");
      return;
    }

    if (n1 === 0 && n2 === 0) {
      setResultado("Indeterminación");
      return;
    }

    if (n2 === 0) {
      setResultado("No existe división para cero");
      return;
    }

    const resultadoDivision = n1 / n2;

    setResultado(`Resultado: ${resultadoDivision}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Calculadora
      </Text>

      <Text style={styles.subtitle}>
        División de dos números
      </Text>

      <NumeroInput
        label="Campo número 1"
        value={numero1}
        onChangeText={setNumero1}
      />

      <NumeroInput
        label="Campo número 2"
        value={numero2}
        onChangeText={setNumero2}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={dividir}
      >
        <Text style={styles.buttonText}>
          Dividir
        </Text>
      </TouchableOpacity>

      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {resultado}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#f5f7fa",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 35,
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  resultContainer: {
    marginTop: 30,
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },

  resultText: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});