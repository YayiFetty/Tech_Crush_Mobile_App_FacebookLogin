import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const logo = require("../Assets/fbklogo.png");
export default function SplashRoute() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/auth/login");
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#020116ff",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      <View
        style={{
          display: "flex",
          flex: 2,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Image
          source={logo}
          style={{
            width: 80,
            height: 80,
          }}
        />
      </View>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ color: "white" }}>from</Text>
        <View style={{ flexDirection: "row", justifyContent: "center", alignItems:"center" }}>
          <FontAwesome6 name="meta" size={30} color="white" />
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 30 }}>
            Meta
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
