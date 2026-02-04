import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";

export default function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <AppInput placeholder="Email or Mobile" />
        <AppInput placeholder="Password" secureTextEntry />

        <View style={{ marginTop: 16 }}>
          <AppButton
            title="Login"
            onPress={() => navigation.replace("Home")}
          />
        </View>

        <TouchableOpacity>
          <Text style={styles.link}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.link}>
            New user? <Text style={styles.linkBold}>Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 12,

    // Android shadow
    elevation: 4,

    // iOS & web shadow
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  link: {
    color: "#2563eb",
    textAlign: "center",
    marginTop: 16,
  },

  linkBold: {
    fontWeight: "600",
  },
});
