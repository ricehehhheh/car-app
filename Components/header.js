import React from "react";
import { View, Text, Image } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Header() {
  return (
    
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        marginHorizontal: 30,
        alignItems: "center",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Image
          source={require("../Assets/person4.png")}
          style={{
            backgroundColor: "#cccccc",
            height: 50,
            width: 50,
            borderRadius: 25, // Adjusted border radius
          }}
        />
        <View style={{ marginLeft: 10 }}>
          <Text style={{ color: "#6b6b6b" }}>Welcome</Text>
          <Text style={{ fontSize: 20, fontWeight: "500" }}>Raees Fatima</Text>
        </View>
      </View>
      <View
        style={{
          backgroundColor: "white",
          height: 50,
          width: 50,
          alignItems: "center",
          justifyContent: "center",
          borderRadius:50,
        }}
      >
        <FontAwesome name="bell-o" size={24} color="black" />
      </View>
    </View>
  );
}
