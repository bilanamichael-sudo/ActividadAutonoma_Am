import { router } from "expo-router";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const acceder = () => {
    router.push("/screen2");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>

      <Image
        source={require("@/assets/images/aplicaciones.png")}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.description}>
        Aplicaciones móviles
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={acceder}
      >
        <Text style={styles.buttonText}>
          Acceder
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
    backgroundColor: "#f5f7fa",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
  },

  image: {
    width: 250,
    height: 200,
    marginBottom: 20,
  },

  description: {
    fontSize: 20,
    marginBottom: 35,
  },

  button: {
    width: "80%",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    backgroundColor: "#2563eb",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});