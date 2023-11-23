import { View, Text, Dimensions, ImageBackground, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Navigation from '../Components/navigation'
import { AntDesign } from '@expo/vector-icons';
const { width, height } = Dimensions.get('screen');
import { useNavigation } from '@react-navigation/core';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function DetailScreen() {
  const [like, setLiked] = useState(false);  // Corrected line
  const navigation = useNavigation();

  return (
    <View>
      <View style={{ width: width, height: 0.5 * height, backgroundColor: '#22262b' }}>
        <View style={{ marginTop: 80, flexDirection: "row", justifyContent: 'space-between', marginHorizontal: 40, alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View style={{ backgroundColor: "#383c40", borderRadius: 50, padding: 10 }}>
              <AntDesign name="arrowleft" size={24} color="white" />
            </View>
          </TouchableOpacity>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: '400' }}>
            Car Details
          </Text>
          <TouchableOpacity onPress={() => setLiked(!like)}>
            <View style={{ backgroundColor: "#383c40", borderRadius: 50, padding: 10 }}>
              <AntDesign name="heart" size={24} color={like ? 'red' : 'white'} />
            </View>
          </TouchableOpacity>
        </View>

        <ImageBackground source={require("../Assets/sample1.png")} style={{ flex: 1, position: 'absolute', width: '100%', height: '100%', marginLeft: 100, marginTop: 20 }} />

      </View>

      <View style={{ height: 0.5 * height, width: width, backgroundColor: 'white', borderTopLeftRadius: 30, borderTopRightRadius: 30, top: -30 }}>
        <View style={{ marginTop: 25, justifyContent: "space-between", flexDirection: "row", marginHorizontal: 15, alignItems: "center" }}>
          <Text style={{ fontSize: 30, fontWeight: "bold" }}>Tesla Model 3</Text>
          <View style={{ flexDirection: "row", alignItems: "center", }}>
            <AntDesign name="star" size={24} color="#fbb14a" style={{ marginRight: 10 }} />
            <Text style={{ fontSize: 20, fontWeight: 600 }}>(4.5)</Text>
          </View>
        </View>
        <View style={{ marginTop: 25, marginHorizontal: 15 }}>
          <Text numberOfLines={2} style={{ fontSize: 16, color: "gray" }}>The Tesla Model 3 is an electric sedan known for its high performance, impressive range, and sleek design. Equipped with advanced features like Autopilot, it has made a significant impact on the electric vehicle market, becoming one of the best-selling electric cars globally. For the latest details, it's advisable to check Tesla's official sources.</Text>

        </View>
        <View style={{ marginTop: 25, marginHorizontal: 15 }}>
          <Text style={{ fontSize: "29" }}>Features</Text>
        </View>
        <View style={{ flex: 1,flexDirection: "row" }}>
          <View style={{ backgroundColor: "#f3f5f7", height: 165, width: 120, marginLeft: 15, marginTop: 10, borderTopLeftRadius: 30, borderTopRightRadius: 30, top: 2, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, }} >
            <View style = {{marginTop:10, marginLeft:15,height: 50,width: 50, backgroundColor:"white", borderRadius: 80, padding:10, alignItems:"center"}}>
          <MaterialCommunityIcons name="car-seat" size={24} color="black" />
            </View> 
            <Text style ={{flexDirection:"row",marginTop:20,marginLeft:15, color:"#6c6e72", fontSize:20 }}>Total</Text>
            <Text style={{flexDirection:"row",marginTop:20,marginLeft:15, color:"#6c6e72", fontSize:20 }}></Text>
          </View>
          <View style={{ backgroundColor: "#f3f5f7", height: 165, width: 120, marginLeft: 15, marginTop: 10, borderTopLeftRadius: 30, borderTopRightRadius: 30, top: 2, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, }} >

          </View>
          <View style={{ backgroundColor: "#f3f5f7", height: 165, width: 120, marginLeft: 15, marginTop: 10, borderTopLeftRadius: 30, borderTopRightRadius: 30, top: 2, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, }} >

          </View>
        </View>

      </View>
    </View>

  )
}
