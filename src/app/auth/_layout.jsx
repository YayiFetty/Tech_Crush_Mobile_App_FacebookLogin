import { FontAwesome6 } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { Pressable } from "react-native";

export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="login" options={{headerShown:false,headerTitle:false}} />
      <Stack.Screen name="register" options={{
        title:"",
        headerStyle:{
            backgroundColor:"#030b3bff"
        },
      headerLeft:() => (
       <Pressable onPress={() => router.back()}>
         <FontAwesome6 name="arrow-left" color="#fff" size={22}/>

       </Pressable>
       )}} />
    </Stack>
  );
}
