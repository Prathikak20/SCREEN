import { View, StyleSheet, Text, TouchableOpacity } from "react-native";
import AppInput from "../components/AppInput";
import AppButton from "../components/AppButton";

export default function RegisterScreen({ navigation }: any) {
  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <AppInput placeholder="Full Name" />
        <AppInput placeholder="Email or Mobile" />
        <AppInput placeholder="Password" secureTextEntry />
        <AppInput placeholder="Confirm Password" secureTextEntry />

        <View style={{ marginTop: 16 }}>
          <AppButton
            title="Register"
            onPress={() => navigation.replace("Login")}
          />
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.link}>
            Already have an account?{" "}
            <Text style={styles.linkBold}>Login</Text>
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
    maxWidth: 520, // good for web & mobile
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
    marginTop: 18,
    textAlign: "center",
    color: "#2563eb",
  },

  linkBold: {
    fontWeight: "600",
  },
});
