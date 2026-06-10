import { View, Text, TextInput } from 'react-native'
import React from 'react'

export default function InputText({label,value,onChangeText,placeholder, secureTextEntry,keyboardType="default"}) {

  return (
    <View style={{width:"100%"}}>
     {label && (
        <Text>{label}</Text>
     )}

     <TextInput
     value={value}

     onChangeText={onChangeText}
     placeholder={placeholder}
     secureTextEntry={secureTextEntry}
     keyboardType={keyboardType}
     placeholderTextColor="#ddd"
     style={{borderWidth:1, borderColor:"#ddd",borderRadius:10, color:"#fff", padding:14, fontSize:16, backgroundColor:"#090324ff"}}/>
    </View>
  )
}