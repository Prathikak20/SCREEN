import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.welcome}>Welcome User</Text>
        <Text style={styles.subText}>Choose an option below</Text>

        <View style={styles.menuContainer}>
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Profile")}
          >
            <Text style={styles.menuText}>👤 Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>⚙️ Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Text style={styles.menuText}>ℹ️ About</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.menuItem, styles.logout]}
            onPress={() => navigation.replace("Login")}
          >
            <Text style={[styles.menuText, styles.logoutText]}>
              🚪 Logout
            </Text>
          </TouchableOpacity>
        </View>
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
    maxWidth: 520,
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 12,

    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  welcome: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  subText: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 6,
    marginBottom: 24,
  },

  menuContainer: {
    gap: 12,
  },

  menuItem: {
    backgroundColor: "#f9fafb",
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  menuText: {
    fontSize: 16,
    fontWeight: "500",
  },

  logout: {
    backgroundColor: "#fee2e2",
    borderColor: "#fecaca",
  },

  logoutText: {
    color: "#b91c1c",
    fontWeight: "600",
  },
});
