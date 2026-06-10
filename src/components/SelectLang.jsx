import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { AntDesign } from '@expo/vector-icons';

const Language = [ "English (UK)",
  "English (US)",
"Yoruba(NIG)"]
export default function SelectLang() {
    const[language, setLanguage] = useState(Language[2]);
    const[visible, setVisible] =useState(false);
  return (
    <View>
      <TouchableOpacity onPress={() => setVisible(true)} style={{flexDirection:"row", alignItems:"center", justifyContent:"center", gap:5}}>
      <Text style={{fontSize:14, color:"#fff"}}>{language}</Text>
      <AntDesign name="down" size={14} color="#fff" />
      </TouchableOpacity>
    </View>
  )
}