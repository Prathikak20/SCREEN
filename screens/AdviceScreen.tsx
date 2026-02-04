import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdviceScreen() {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://api.adviceslip.com/advice");
      setAdvice(res.data.slip.advice);
    } catch {
      setAdvice("Failed to load advice");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvice();
  }, []);

  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.title}>Daily Advice</Text>

        {loading ? (
          <ActivityIndicator size="large" />
        ) : (
          <Text style={styles.text}>{advice}</Text>
        )}

        <TouchableOpacity style={styles.button} onPress={fetchAdvice}>
          <Text style={styles.buttonText}>Get New Advice</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f8",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 12,
    width: "100%",
    maxWidth: 500,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  text: {
    textAlign: "center",
    fontSize: 16,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});


// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
// } from "react-native";
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function AdviceScreen() {
//   const [advice, setAdvice] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [filter, setFilter] = useState<"short" | "long">("short");

//   const fetchAdvice = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("https://api.adviceslip.com/advice");
//       setAdvice(res.data.slip.advice);
//     } catch {
//       setAdvice("Failed to load advice");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchAdvice();
//   }, []);

//   // Filter logic
//   const isShort = advice.length <= 80;
//   const showAdvice =
//     (filter === "short" && isShort) ||
//     (filter === "long" && !isShort);

//   return (
//     <View style={styles.page}>
//       <View style={styles.card}>
//         <Text style={styles.title}>Daily Advice</Text>

//         {loading ? (
//           <ActivityIndicator size="large" color="#2563eb" />
//         ) : showAdvice ? (
//           <Text style={styles.text}>{advice}</Text>
//         ) : (
//           <Text style={styles.infoText}>
//             This advice does not match the selected filter.
//           </Text>
//         )}

//         {/* Fetch advice */}
//         <TouchableOpacity style={styles.button} onPress={fetchAdvice}>
//           <Text style={styles.buttonText}>Get New Advice</Text>
//         </TouchableOpacity>

//         {/* Filters */}
//         <View style={styles.filterContainer}>
//           <TouchableOpacity
//             style={[
//               styles.filterButton,
//               filter === "short" && styles.activeFilter,
//             ]}
//             onPress={() => setFilter("short")}
//           >
//             <Text style={styles.filterText}>Short Advice</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[
//               styles.filterButton,
//               filter === "long" && styles.activeFilter,
//             ]}
//             onPress={() => setFilter("long")}
//           >
//             <Text style={styles.filterText}>Long Advice</Text>
//           </TouchableOpacity>
//         </View>

//         <Text style={styles.lengthText}>
//           Length: {advice.length} characters
//         </Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   page: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f4f6f8",
//     padding: 20,
//   },
//   card: {
//     backgroundColor: "#fff",
//     padding: 24,
//     borderRadius: 12,
//     width: "100%",
//     maxWidth: 500,
//     elevation: 4,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 16,
//   },
//   text: {
//     textAlign: "center",
//     fontSize: 16,
//     marginBottom: 20,
//     color: "#374151",
//   },
//   infoText: {
//     textAlign: "center",
//     fontSize: 15,
//     color: "#6b7280",
//     marginBottom: 20,
//   },
//   button: {
//     backgroundColor: "#2563eb",
//     padding: 14,
//     borderRadius: 10,
//     marginTop: 12,
//   },
//   buttonText: {
//     color: "#fff",
//     textAlign: "center",
//     fontWeight: "600",
//   },
//   filterContainer: {
//     flexDirection: "row",
//     gap: 10,
//     marginTop: 16,
//   },
//   filterButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: "#d1d5db",
//     alignItems: "center",
//   },
//   activeFilter: {
//     backgroundColor: "#2563eb",
//     borderColor: "#2563eb",
//   },
//   filterText: {
//     color: "#111827",
//     fontWeight: "600",
//   },
//   lengthText: {
//     textAlign: "center",
//     marginTop: 10,
//     color: "#6b7280",
//     fontSize: 13,
//   },
// });
