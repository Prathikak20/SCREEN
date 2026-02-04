// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// export default function HomeScreen({ navigation }: any) {
//   return (
//     <View style={styles.page}>
//       <View style={styles.card}>
//         <Text style={styles.welcome}>Welcome User</Text>
//         <Text style={styles.subText}>Choose an option below</Text>

//         <View style={styles.menuContainer}>
//           <TouchableOpacity
//             style={styles.menuItem}
//             onPress={() => navigation.navigate("Profile")}
//           >
//             <Text style={styles.menuText}>👤 Profile</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.menuItem}>
//             <Text style={styles.menuText}>⚙️ Settings</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.menuItem}>
//             <Text style={styles.menuText}>ℹ️ About</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.menuItem, styles.logout]}
//             onPress={() => navigation.replace("Login")}
//           >
//             <Text style={[styles.menuText, styles.logoutText]}>
//               🚪 Logout
//             </Text>
//           </TouchableOpacity>
//         </View>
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
//     maxWidth: 520,
//     backgroundColor: "#ffffff",
//     padding: 24,
//     borderRadius: 12,

//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//   },

//   welcome: {
//     fontSize: 24,
//     fontWeight: "bold",
//     textAlign: "center",
//   },

//   subText: {
//     textAlign: "center",
//     color: "#6b7280",
//     marginTop: 6,
//     marginBottom: 24,
//   },

//   menuContainer: {
//     gap: 12,
//   },

//   menuItem: {
//     backgroundColor: "#f9fafb",
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#e5e7eb",
//   },

//   menuText: {
//     fontSize: 16,
//     fontWeight: "500",
//   },

//   logout: {
//     backgroundColor: "#fee2e2",
//     borderColor: "#fecaca",
//   },

//   logoutText: {
//     color: "#b91c1c",
//     fontWeight: "600",
//   },
// });














// import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from "react-native";
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function HomeScreen({ navigation }: any) {
//   const [advice, setAdvice] = useState<string>("");
//   const [loading, setLoading] = useState<boolean>(false);

//   // Function to fetch advice from API
//   const fetchAdvice = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("https://api.adviceslip.com/advice");
//       setAdvice(response.data.slip.advice);
//     } catch (error) {
//       setAdvice("Failed to load advice. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch advice once when screen loads
//   useEffect(() => {
//     fetchAdvice();
//   }, []);

//   return (
//     <View style={styles.page}>
//       <View style={styles.card}>
//         <Text style={styles.title}>Daily Advice</Text>

//         {loading ? (
//           <ActivityIndicator size="large" color="#2563eb" />
//         ) : (
//           <Text style={styles.adviceText}>{advice}</Text>
//         )}

//         <TouchableOpacity style={styles.button} onPress={fetchAdvice}>
//           <Text style={styles.buttonText}>Get New Advice</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, styles.profileButton]}
//           onPress={() => navigation.navigate("Profile")}
//         >
//           <Text style={styles.buttonText}>Go to Profile</Text>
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
//     maxWidth: 520,
//     backgroundColor: "#ffffff",
//     padding: 24,
//     borderRadius: 12,

//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//   },

//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 16,
//   },

//   adviceText: {
//     fontSize: 16,
//     textAlign: "center",
//     color: "#374151",
//     marginBottom: 20,
//   },

//   button: {
//     backgroundColor: "#2563eb",
//     paddingVertical: 14,
//     borderRadius: 10,
//     marginTop: 12,
//   },

//   profileButton: {
//     backgroundColor: "#4b5563",
//   },

//   buttonText: {
//     color: "#ffffff",
//     textAlign: "center",
//     fontWeight: "600",
//   },
// });









// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   Image,
// } from "react-native";
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function HomeScreen({ navigation }: any) {
//   // Advice API states
//   const [advice, setAdvice] = useState<string>("");
//   const [adviceLoading, setAdviceLoading] = useState<boolean>(false);

//   // NASA API states
//   const [nasaImage, setNasaImage] = useState<string>("");
//   const [nasaTitle, setNasaTitle] = useState<string>("");
//   const [nasaLoading, setNasaLoading] = useState<boolean>(false);

//   // Fetch Advice (Advice Slip API)
//   const fetchAdvice = async () => {
//     try {
//       setAdviceLoading(true);
//       const response = await axios.get("https://api.adviceslip.com/advice");
//       setAdvice(response.data.slip.advice);
//     } catch (error) {
//       setAdvice("Failed to load advice.");
//     } finally {
//       setAdviceLoading(false);
//     }
//   };

//   // Fetch NASA Image (NASA APOD API)
//   const fetchNasaImage = async () => {
//     try {
//       setNasaLoading(true);
//       const response = await axios.get(
//         "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
//       );

//       // Sometimes NASA returns video instead of image
//       if (response.data.media_type === "image") {
//         setNasaImage(response.data.url);
//         setNasaTitle(response.data.title);
//       } else {
//         setNasaTitle("Today's NASA content is a video.");
//         setNasaImage("");
//       }
//     } catch (error) {
//       console.log("Failed to load NASA image");
//     } finally {
//       setNasaLoading(false);
//     }
//   };

//   // Load APIs when screen opens
//   useEffect(() => {
//     fetchAdvice();
//     fetchNasaImage();
//   }, []);

//   return (
//     <View style={styles.page}>
//       <View style={styles.card}>
//         {/* ===== Advice Section ===== */}
//         <Text style={styles.title}>Daily Advice</Text>

//         {adviceLoading ? (
//           <ActivityIndicator size="large" color="#2563eb" />
//         ) : (
//           <Text style={styles.adviceText}>{advice}</Text>
//         )}

//         <TouchableOpacity style={styles.button} onPress={fetchAdvice}>
//           <Text style={styles.buttonText}>Get New Advice</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, styles.profileButton]}
//           onPress={() => navigation.navigate("Profile")}
//         >
//           <Text style={styles.buttonText}>Go to Profile</Text>
//         </TouchableOpacity>

//         {/* ===== NASA Image Section ===== */}
//         <Text style={styles.title}>NASA Image of the Day</Text>

//         {nasaLoading ? (
//           <ActivityIndicator size="large" color="#2563eb" />
//         ) : (
//           nasaImage !== "" && (
//             <>
//               <Image
//                 source={{ uri: nasaImage }}
//                 style={styles.image}
//                 resizeMode="cover"
//               />
//               <Text style={styles.nasaTitle}>{nasaTitle}</Text>
//             </>
//           )
//         )}

//         <TouchableOpacity style={styles.button} onPress={fetchNasaImage}>
//           <Text style={styles.buttonText}>Load New NASA Image</Text>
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
//     maxWidth: 520,
//     backgroundColor: "#ffffff",
//     padding: 24,
//     borderRadius: 12,

//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//   },

//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 16,
//     marginTop: 20,
//   },

//   adviceText: {
//     fontSize: 16,
//     textAlign: "center",
//     color: "#374151",
//     marginBottom: 20,
//   },

//   button: {
//     backgroundColor: "#2563eb",
//     paddingVertical: 14,
//     borderRadius: 10,
//     marginTop: 12,
//   },

//   profileButton: {
//     backgroundColor: "#4b5563",
//   },

//   buttonText: {
//     color: "#ffffff",
//     textAlign: "center",
//     fontWeight: "600",
//   },

//   image: {
//     width: "100%",
//     height: 200,
//     borderRadius: 10,
//     marginBottom: 10,
//   },

//   nasaTitle: {
//     textAlign: "center",
//     fontWeight: "600",
//     marginBottom: 10,
//   },
// });


// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
//   Image,
// } from "react-native";
// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function HomeScreen({ navigation }: any) {
//   // Advice API states
//   const [advice, setAdvice] = useState<string>("");
//   const [adviceLoading, setAdviceLoading] = useState<boolean>(false);

//   // Dog Image API states
//   const [dogImage, setDogImage] = useState<string>("");
//   const [dogLoading, setDogLoading] = useState<boolean>(false);

//   // Fetch Advice (Advice Slip API)
//   const fetchAdvice = async () => {
//     try {
//       setAdviceLoading(true);
//       const response = await axios.get("https://api.adviceslip.com/advice");
//       setAdvice(response.data.slip.advice);
//     } catch (error) {
//       setAdvice("Failed to load advice.");
//     } finally {
//       setAdviceLoading(false);
//     }
//   };

//   // Fetch Dog Image (Dog CEO API)
//   const fetchDogImage = async () => {
//     try {
//       setDogLoading(true);
//       const response = await axios.get(
//         "https://dog.ceo/api/breeds/image/random"
//       );
//       setDogImage(response.data.message);
//     } catch (error) {
//       console.log("Failed to load dog image");
//     } finally {
//       setDogLoading(false);
//     }
//   };

//   // Load APIs when screen opens
//   useEffect(() => {
//     fetchAdvice();
//     fetchDogImage();
//   }, []);

//   return (
//     <View style={styles.page}>
//       {/* ===== Advice Card ===== */}
//       <View style={styles.card}>
//         <Text style={styles.title}>Daily Advice</Text>

//         {adviceLoading ? (
//           <ActivityIndicator size="large" color="#2563eb" />
//         ) : (
//           <Text style={styles.adviceText}>{advice}</Text>
//         )}

//         <TouchableOpacity style={styles.button} onPress={fetchAdvice}>
//           <Text style={styles.buttonText}>Get New Advice</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.button, styles.profileButton]}
//           onPress={() => navigation.navigate("Profile")}
//         >
//           <Text style={styles.buttonText}>Go to Profile</Text>
//         </TouchableOpacity>
//       </View>

//       {/* ===== Dog Image Card ===== */}
//       <View style={styles.card}>
//         <Text style={styles.title}>Random Dog Image</Text>

//         {dogLoading ? (
//           <ActivityIndicator size="large" color="#2563eb" />
//         ) : (
//           dogImage !== "" && (
//             <Image
//               source={{ uri: dogImage }}
//               style={styles.dogImage}
//               resizeMode="contain"
//             />
//           )
//         )}

//         <TouchableOpacity style={styles.button} onPress={fetchDogImage}>
//           <Text style={styles.buttonText}>Load New Dog Image</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   page: {
//     flex: 1,
//     backgroundColor: "#f4f6f8",
//     padding: 20,
//     alignItems: "center",
//   },

//   card: {
//     width: "100%",
//     maxWidth: 520,
//     backgroundColor: "#ffffff",
//     padding: 24,
//     borderRadius: 12,
//     marginBottom: 20,

//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//   },

//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 16,
//   },

//   adviceText: {
//     fontSize: 16,
//     textAlign: "center",
//     color: "#374151",
//     marginBottom: 20,
//   },

//   button: {
//     backgroundColor: "#2563eb",
//     paddingVertical: 14,
//     borderRadius: 10,
//     marginTop: 12,
//   },

//   profileButton: {
//     backgroundColor: "#4b5563",
//   },

//   buttonText: {
//     color: "#ffffff",
//     textAlign: "center",
//     fontWeight: "600",
//   },

//   dogImage: {
//     width: "100%",
//     height: 260,
//     borderRadius: 10,
//     marginBottom: 16,
//     backgroundColor: "#f1f5f9",
//   },
// });


// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

// export default function HomeScreen({ navigation }: any) {
//   return (
//     <View style={styles.page}>
//       <View style={styles.card}>
//         <Text style={styles.welcome}>Welcome 👋</Text>
//         <Text style={styles.subText}>Choose an option below</Text>

//         <View style={styles.menuContainer}>
//           <TouchableOpacity
//             style={styles.menuItem}
//             onPress={() => navigation.navigate("Profile")}
//           >
//             <Text style={styles.menuText}>👤 Profile</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.menuItem}>
//             <Text style={styles.menuText}>⚙️ Settings</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.menuItem}>
//             <Text style={styles.menuText}>ℹ️ About</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={[styles.menuItem, styles.logout]}
//             onPress={() => navigation.replace("Login")}
//           >
//             <Text style={[styles.menuText, styles.logoutText]}>
//               🚪 Logout
//             </Text>
//           </TouchableOpacity>
//         </View>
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
//     maxWidth: 520,
//     backgroundColor: "#ffffff",
//     padding: 24,
//     borderRadius: 12,

//     elevation: 4,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     shadowRadius: 10,
//     shadowOffset: { width: 0, height: 4 },
//   },

//   welcome: {
//     fontSize: 24,
//     fontWeight: "bold",
//     textAlign: "center",
//   },

//   subText: {
//     textAlign: "center",
//     color: "#6b7280",
//     marginTop: 6,
//     marginBottom: 24,
//   },

//   menuContainer: {
//     gap: 12,
//   },

//   menuItem: {
//     backgroundColor: "#f9fafb",
//     paddingVertical: 16,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#e5e7eb",
//   },

//   menuText: {
//     fontSize: 16,
//     fontWeight: "500",
//   },

//   logout: {
//     backgroundColor: "#fee2e2",
//     borderColor: "#fecaca",
//   },

//   logoutText: {
//     color: "#b91c1c",
//     fontWeight: "600",
//   },
// });



import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.page}>
      <View style={styles.card}>
        <Text style={styles.welcome}>Welcome 👋</Text>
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

          {/* 🔹 Advice Slip */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Advice")}
          >
            <Text style={styles.menuText}>💡 Advice Slip</Text>
          </TouchableOpacity>

          {/* 🔹 Image Loader */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => navigation.navigate("Image")}
          >
            <Text style={styles.menuText}>🖼️ Image Loader</Text>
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
