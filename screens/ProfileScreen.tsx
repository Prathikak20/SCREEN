// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// import AppButton from "../components/AppButton";

// export default function ProfileScreen({ navigation }: any) {
//   return (
//     <View style={styles.page}>
//       <View style={styles.card}>
//         {/* Avatar */}
//         <View style={styles.avatar}>
//           <Text style={styles.avatarText}>J</Text>
//         </View>

//         {/* Name */}
//         <Text style={styles.name}>Jennie</Text>

//         {/* User details */}
//         <View style={styles.infoContainer}>
//           <View style={styles.infoRow}>
//             <Text style={styles.label}>Email</Text>
//             <Text style={styles.value}>jennie@example.com</Text>
//           </View>

//           <View style={styles.infoRow}>
//             <Text style={styles.label}>Mobile</Text>
//             <Text style={styles.value}>9876543210</Text>
//           </View>
//         </View>

//         {/* Actions */}
//         <View style={{ marginTop: 20 }}>
//           <AppButton title="Edit Profile" onPress={() => {}} />
//         </View>

//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Text style={styles.back}>← Back to Home</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }
// const styles = StyleSheet.create({
//   page: {
//     flex: 1,
//     backgroundColor: "#f4f6f8",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },

//   card: {
//     width: "100%",
//     maxWidth: 420,
//     backgroundColor: "#ffffff",
//     padding: 24,
//     borderRadius: 12,

//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//   },

//   avatar: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     backgroundColor: "#2563eb",
//     justifyContent: "center",
//     alignItems: "center",
//     alignSelf: "center",
//     marginBottom: 12,
//   },

//   avatarText: {
//     color: "#ffffff",
//     fontSize: 28,
//     fontWeight: "bold",
//   },

//   name: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 20,
//   },

//   infoContainer: {
//     gap: 12,
//   },

//   infoRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     backgroundColor: "#f9fafb",
//     padding: 14,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: "#e5e7eb",
//   },

//   label: {
//     color: "#6b7280",
//     fontWeight: "500",
//   },

//   value: {
//     fontWeight: "600",
//   },

//   back: {
//     marginTop: 18,
//     textAlign: "center",
//     color: "#2563eb",
//     fontWeight: "500",
//   },
// });


import { View, Text, StyleSheet, Image, ActivityIndicator, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";

type User = {
  name: string;
  email: string;
  phone: string;
  country: string;
  picture: string;
};

export default function ProfileScreen({ navigation }: any) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://randomuser.me/api/");
      const data = response.data.results[0];

      setUser({
        name: `${data.name.first} ${data.name.last}`,
        email: data.email,
        phone: data.phone,
        country: data.location.country,
        picture: data.picture.large,
      });
    } catch (error) {
      console.log("Failed to load user data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        {loading || !user ? (
          <ActivityIndicator size="large" color="#2563eb" />
        ) : (
          <>
            {/* Profile Image */}
            <Image source={{ uri: user.picture }} style={styles.avatar} />

            {/* Name */}
            <Text style={styles.name}>{user.name}</Text>

            {/* User Details */}
            <View style={styles.infoRow}>
              <Text style={styles.label}>Email</Text>
              <Text style={styles.value}>{user.email}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{user.phone}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Country</Text>
              <Text style={styles.value}>{user.country}</Text>
            </View>

            {/* Refresh Button */}
            <TouchableOpacity style={styles.button} onPress={fetchUser}>
              <Text style={styles.buttonText}>Load Another User</Text>
            </TouchableOpacity>
          </>
        )}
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
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: "center",
    marginBottom: 12,
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f9fafb",
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 10,
  },

  label: {
    color: "#6b7280",
    fontWeight: "500",
  },

  value: {
    fontWeight: "600",
    flexShrink: 1,
    textAlign: "right",
  },

  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 16,
  },

  buttonText: {
    color: "#ffffff",
    textAlign: "center",
    fontWeight: "600",
  },
});
