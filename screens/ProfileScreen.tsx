import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import AppButton from "../components/AppButton";

export default function ProfileScreen({ navigation }: any) {
  return (
    <View style={styles.page}>
      <View style={styles.card}>
        {/* Avatar */}
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>J</Text>
        </View>

        {/* Name */}
        <Text style={styles.name}>Jennie</Text>

        {/* User details */}
        <View style={styles.infoContainer}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>jennie@example.com</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Mobile</Text>
            <Text style={styles.value}>9876543210</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={{ marginTop: 20 }}>
          <AppButton title="Edit Profile" onPress={() => {}} />
        </View>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back to Home</Text>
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

    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 12,
  },

  avatarText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "bold",
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  infoContainer: {
    gap: 12,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f9fafb",
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },

  label: {
    color: "#6b7280",
    fontWeight: "500",
  },

  value: {
    fontWeight: "600",
  },

  back: {
    marginTop: 18,
    textAlign: "center",
    color: "#2563eb",
    fontWeight: "500",
  },
});
