import { Button, Pressable, Text, View } from "react-native";
import SelectLang from "../../components/SelectLang";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { useState } from "react";
import InputText from "../../components/InputText";
import { router } from "expo-router";
import { FontAwesome6 } from "@expo/vector-icons";

const Logo = require("../../Assets/fbklogo.png")
export default function Login() {
    const[form,setForm]=useState({
        email:"",
        number:"",
        password:""
    })

  return (
    <SafeAreaView style={{flex:1, backgroundColor:"#030b3bff", padding:20 }}>
      <View style={{flex:1,    height:"100%"}}>
       
          <SelectLang/>
         <View style={{flex:1, justifyContent:"center", alignItems:'center', }}>
           
        <Image source={Logo} style={{width:80, height:80, }}/>
        </View>
       
       <View style={{flex:1, flexDirection:"column", gap:20}}>
            <InputText
            placeholder="Mobile Number or email address"
            value={form.email || form.number}
            onChangeText={() => console.log("click")}
            keyboardType="default"/>
            <InputText 
            placeholder="Password"
            value={form.password}
            onChangeText={() => console.log("click")}
            secureTextEntry/>
            
             <Pressable onPress={() => router.navigate("home")} style={{backgroundColor:"rgb(8,102,255)", borderRadius:20, padding:15}}>
                <Text style={{color:"white", textAlign:"center"}}>Log in</Text>
            </Pressable>
            <Pressable onPress={() => router.navigate("auth/forgotten")}>
                <Text style={{color:"white", textAlign:"center"}}>Forgotten password ?</Text>
            </Pressable>
        </View>

        <View style={{marginBottom:20}}>
            <Pressable  onPress={() => router.navigate("auth/register")} style={{borderWidth:1, borderColor:"#fff", borderRadius:40, padding:15, marginBottom:20  }}>
                <Text style={{color:"white", textAlign:"center", fontSize:16}}>create new account</Text></Pressable>
            
                 <View style={{ flexDirection: "row", justifyContent: "center", alignItems:"center" }}>
          <FontAwesome6 name="meta" size={30} color="white" />
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 30 }}>
            Meta
          </Text>
        </View>
            
        </View>
      </View>
    </SafeAreaView>
  );
}
