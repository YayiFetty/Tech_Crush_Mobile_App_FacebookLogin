import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'

const imageJoinFbk = require("../../Assets/joinfbk.jpg")
export default function Register() {
  return (
    <SafeAreaView style={{flex:1, backgroundColor:"#030b3bff", paddingHorizontal:20 , gap:20}}>
      <Text style={{color:"white", fontSize:44, fontWeight:"bold", marginTop:-20}}>Join Facebook</Text>
      <Image source={imageJoinFbk} style={{width:"100%", height:"30%", resizeMode:"cover", borderRadius:30}}/>
      <Text style={{color:"#fff", fontSize:20,}}>Create new account to connect with friends , family and 
        communities of people who share your interests</Text>

          <View>
            <Pressable  onPress={() => router.navigate("auth/yourname")} style={{backgroundColor:"rgb(8,102,255)", borderRadius:40, padding:15, marginBottom:20  }}>
            <Text style={{color:"white", textAlign:"center", fontSize:16}}>create new account</Text>
            </Pressable>
          <Pressable  onPress={() => router.navigate("auth/")} style={{backgroundColor:"#3d3c3cff", borderRadius:40, padding:15, marginBottom:20  }}>
            <Text style={{color:"white", textAlign:"center", fontSize:16}}>find my account</Text>
            </Pressable>
          </View>
                    
    </SafeAreaView>
  )
}