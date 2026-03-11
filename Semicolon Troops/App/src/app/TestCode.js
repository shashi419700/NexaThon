// import { CameraView, useCameraPermissions } from "expo-camera";
// import { useState, useRef, useEffect } from "react";
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   Image,
//   StyleSheet,
//   SafeAreaView,
//   ActivityIndicator,
//   Animated,
// } from "react-native";

// export default function MoodDetectionScreen() {
//   const [permission, requestPermission] = useCameraPermissions();
//   const [cameraStarted, setCameraStarted] = useState(false);
//   const [photo, setPhoto] = useState(null);
//   const [mood, setMood] = useState("");
//   const [loading, setLoading] = useState(false);

//   const cameraRef = useRef(null);
//   const scanAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     console.log("Requesting camera permission...");
//     requestPermission();
//   }, []);

//   useEffect(() => {
//     Animated.loop(
//       Animated.timing(scanAnim, {
//         toValue: 200,
//         duration: 2000,
//         useNativeDriver: true,
//       }),
//     ).start();
//   }, []);

//   const startCamera = () => {
//     console.log("Camera started");
//     setCameraStarted(true);
//   };

//   const takePicture = async () => {
//     try {
//       if (!cameraRef.current) {
//         console.log("Camera not ready");
//         return;
//       }

//       console.log("Capturing photo...");

//       const pic = await cameraRef.current.takePictureAsync({
//         quality: 0.7,
//         base64: false,
//       });

//       console.log("Photo captured:", pic);

//       setPhoto(pic.uri);

//       detectEmotion(pic.uri);
//     } catch (error) {
//       console.log("Camera error:", error);
//     }
//   };

// const detectEmotion = async (imageUri) => {
//   console.log("Starting emotion detection");

//   setLoading(true);

//   try {
//     const formData = new FormData();

//     formData.append("api_key", "uoQOr70FiA8C9jNQmlYeJPUnmPW4qTUl");
//     formData.append("api_secret", "F9-TEBqvOkWyp9LVYzwMx_iU3QScIOeW");

//     formData.append("image_file", {
//       uri: imageUri,
//       type: "image/jpeg",
//       name: "face.jpg",
//     });

//     formData.append("return_attributes", "emotion");

//     console.log("Sending request to Face++");

//     const response = await fetch(
//       "https://api-us.faceplusplus.com/facepp/v3/detect",
//       {
//         method: "POST",
//         body: formData,
//       }
//     );

//     console.log("Status:", response.status);

//     const result = await response.json();

//     console.log("API Result:", result);

//     if (result.faces && result.faces.length > 0) {
//       const emotions = result.faces[0].attributes.emotion;

//       const moodDetected = Object.keys(emotions).reduce((a, b) =>
//         emotions[a] > emotions[b] ? a : b
//       );

//       console.log("Detected Mood:", moodDetected);

//       setMood(moodDetected);
//     } else {
//       setMood("No face detected");
//     }
//   } catch (error) {
//     console.log("Emotion API error:", error);
//     setMood("Error detecting mood");
//   }

//   setLoading(false);
// };

//   const resetScan = () => {
//     console.log("Reset scan");

//     setPhoto(null);
//     setMood("");
//     setCameraStarted(false);
//   };

//   if (!permission) return <View />;

//   if (!permission.granted) {
//     return (
//       <View style={styles.center}>
//         <Text>Camera permission required</Text>
//         <TouchableOpacity onPress={requestPermission}>
//           <Text>Grant Permission</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       {!cameraStarted ? (
//         <View style={styles.startContainer}>
//           <Text style={styles.title}>AI Mood Scanner</Text>

//           <TouchableOpacity style={styles.startBtn} onPress={startCamera}>
//             <Text style={styles.startText}>Start Scan</Text>
//           </TouchableOpacity>
//         </View>
//       ) : (
//         <>
//           <CameraView style={styles.camera} facing="front" ref={cameraRef} />

//           <View style={styles.overlay}>
//             <View style={styles.faceFrame} />

//             <Animated.View
//               style={[
//                 styles.scanLine,
//                 { transform: [{ translateY: scanAnim }] },
//               ]}
//             />
//           </View>

//           <View style={styles.bottomContainer}>
//             <TouchableOpacity style={styles.captureBtn} onPress={takePicture}>
//               <View style={styles.innerCircle} />
//             </TouchableOpacity>
//           </View>
//         </>
//       )}

//       {loading && (
//         <View style={styles.loadingBox}>
//           <ActivityIndicator size="large" color="#00E5FF" />
//           <Text style={{ color: "#fff", marginTop: 10 }}>
//             Detecting Emotion...
//           </Text>
//         </View>
//       )}

//       {photo && !loading && (
//         <View style={styles.resultCard}>
//           <Image source={{ uri: photo }} style={styles.image} />

//           <Text style={styles.moodText}>Mood: {mood}</Text>

//           <TouchableOpacity style={styles.resetBtn} onPress={resetScan}>
//             <Text style={{ color: "#fff" }}>Scan Again</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000",
//   },

//   camera: {
//     flex: 1,
//   },

//   startContainer: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   title: {
//     fontSize: 30,
//     color: "#fff",
//     fontWeight: "bold",
//     marginBottom: 30,
//   },

//   startBtn: {
//     backgroundColor: "#00E5FF",
//     paddingHorizontal: 40,
//     paddingVertical: 15,
//     borderRadius: 30,
//   },

//   startText: {
//     fontSize: 18,
//     fontWeight: "bold",
//   },

//   overlay: {
//     position: "absolute",
//     top: "25%",
//     alignSelf: "center",
//     alignItems: "center",
//   },

//   faceFrame: {
//     width: 250,
//     height: 250,
//     borderRadius: 150,
//     borderWidth: 3,
//     borderColor: "#00E5FF",
//   },

//   scanLine: {
//     width: 240,
//     height: 2,
//     backgroundColor: "#00E5FF",
//     position: "absolute",
//   },

//   bottomContainer: {
//     position: "absolute",
//     bottom: 40,
//     alignSelf: "center",
//   },

//   captureBtn: {
//     width: 80,
//     height: 80,
//     borderRadius: 50,
//     backgroundColor: "#ffffff50",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   innerCircle: {
//     width: 60,
//     height: 60,
//     borderRadius: 40,
//     backgroundColor: "#fff",
//   },

//   loadingBox: {
//     position: "absolute",
//     alignSelf: "center",
//     top: "45%",
//     alignItems: "center",
//   },

//   resultCard: {
//     position: "absolute",
//     bottom: 120,
//     alignSelf: "center",
//     backgroundColor: "#111",
//     padding: 20,
//     borderRadius: 20,
//     alignItems: "center",
//   },

//   image: {
//     width: 120,
//     height: 120,
//     borderRadius: 10,
//   },

//   moodText: {
//     fontSize: 22,
//     color: "#00E5FF",
//     fontWeight: "bold",
//     marginTop: 10,
//   },

//   resetBtn: {
//     marginTop: 10,
//     backgroundColor: "#00E5FF",
//     padding: 10,
//     borderRadius: 10,
//   },

//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
// });



//Command File 
// C:\Users\inter\AppData\Local\Programs\Python\Python312\python.exe