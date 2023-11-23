import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import React from "react";
import Animated, { FadeInLeft } from "react-native-reanimated";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const { width, height } = Dimensions.get("screen");
  const navigation = useNavigation();

  return (

    <View style={{ flex: 1, justifyContent: 'center' }}>
      <TouchableOpacity onPress={()=>navigation.navigate('detail')}>
        <Text>Muslim Button !</Text>
      </TouchableOpacity>

    </View>
  );
}
