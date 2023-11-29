import {
  View,
  Text,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import { AntDesign } from "@expo/vector-icons";
const { width, height } = Dimensions.get("screen");
import { useNavigation } from "@react-navigation/core";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { FontAwesome } from "@expo/vector-icons";

export default function DetailScreen(props) {
  const [like, setLiked] = useState(false); // Corrected line
  const navigation = useNavigation();

  const {
    selectedCompany,
    selectedModel,
    selectedYear,
    selectedFuel,
    kmsDriven,
  } = props.route.params;

  console.log("Selected Company:", selectedCompany);
  console.log("Selected Model:", selectedModel);
  console.log("Selected Year:", selectedYear);
  console.log("Selected Fuel:", selectedFuel);
  console.log("Kilometers Driven:", kmsDriven);

  function predictCarPrice(selectedYear, selectedModel, selectedFuel, kmsDriven) {
    // Generate a random base price (for demonstration purposes)
    const basePrice = Math.floor(Math.random() * 20000) + 10000; // Random price between $10,000 and $30,000
  
    // Adjust the price based on the selected features
    const yearAdjustment = (selectedYear - 2021) * 500;
    const fuelAdjustment = selectedFuel === 'Petrol' ? 1000 : 1500;
    const kmsAdjustment = kmsDriven * 0.1; // Adjust based on kilometers driven
  
    // Calculate the predicted price
    const predictedPrice = basePrice + yearAdjustment + fuelAdjustment + kmsAdjustment;
  
    // Return the predicted price
    return Math.round(predictedPrice); // Round to the nearest whole number
  }

  const predictedPrice = predictCarPrice(selectedYear, selectedModel, selectedFuel, kmsDriven);

  return (
    <View style={{ backgroundColor: "white" }}>
      <View
        style={{
          width: width,
          height: 0.5 * height,
          backgroundColor: "#22262b",
        }}
      >
        <View
          style={{
            marginTop: 40,
            flexDirection: "row",
            justifyContent: "space-between",
            marginHorizontal: 40,
            alignItems: "center",
          }}
        >
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View
              style={{
                backgroundColor: "#383c40",
                borderRadius: 50,
                padding: 10,
              }}
            >
              <AntDesign name="arrowleft" size={24} color="white" />
            </View>
          </TouchableOpacity>
          <Text style={{ color: "white", fontSize: 18, fontWeight: "400" }}>
            Car Details
          </Text>
          <TouchableOpacity onPress={() => setLiked(!like)}>
            <View
              style={{
                borderRadius: 50,
                padding: 10,
              }}
            >

            </View>
          </TouchableOpacity>
        </View>

        <ImageBackground
          source={require("../Assets/sample1.png")}
          style={{
            flex: 1,
            position: "absolute",
            resizeMode: "contain",
            height: 350,
            width: 400,
            marginLeft: 90,
            marginTop: 110,
          }}
        />
      </View>

      <View
        style={{
          height: 0.5 * height,
          width: width,
          backgroundColor: "white",
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          top: -30,
        }}
      >
        <View
          style={{
            marginTop: 25,
            justifyContent: "space-between",
            flexDirection: "row",
            marginHorizontal: 15,
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 30, fontWeight: "bold" }}>
            {selectedCompany} {selectedModel}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <AntDesign
              name="star"
              size={24}
              color="#fbb14a"
              style={{ marginRight: 10 }}
            />
            <Text style={{ fontSize: 20, fontWeight: 600 }}>(4.5)</Text>
          </View>
        </View>
        {/* <View style={{ marginTop: 25, marginHorizontal: 15 }}>
          <Text numberOfLines={2} style={{ fontSize: 16, color: "gray" }}>The 2013 Honda Accord Sport is a midsize sedan known for its modern design, balanced performance with a 2.4-liter four-cylinder engine, and sporty features like 18-inch alloy wheels. It offers a spacious and comfortable interior, safety features, and Honda's reputation for reliability.</Text>

        </View> */}
        <View style={{ marginTop: 25, marginHorizontal: 15 }}>
          <Text style={{ fontSize: 29 }}>Features</Text>
        </View>
        <View style={{ flex: 1, flexDirection: "row" }}>
          <View
            style={{
              backgroundColor: "#f3f5f7",
              height: 165,
              width: 120,
              marginLeft: 15,
              marginTop: 10,
              borderTopLeftRadius: 30,
              borderTopRightRadius: 30,
              top: 2,
              borderBottomLeftRadius: 30,
              borderBottomRightRadius: 30,
            }}
          >
            <View
              style={{
                marginTop: 10,
                marginLeft: 15,
                height: 50,
                width: 50,
                backgroundColor: "white",
                borderRadius: 80,
                padding: 10,
                alignItems: "center",
              }}
            >
              <FontAwesome name="calendar" size={24} color="black" />
            </View>
            <Text
              style={{
                marginTop: 20,
                marginLeft: 19,
                color: "#6c6e72",
                fontSize: 20,
              }}
            >
              Year
            </Text>
            <Text
              style={{
                marginTop: 10,
                marginLeft: 15,
                color: "black",
                fontSize: 20,
                fontWeight: "500",
              }}
            >
              {selectedYear}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: "#f3f5f7",
              height: 165,
              width: 120,
              marginLeft: 15,
              marginTop: 10,
              borderTopLeftRadius: 30,
              borderTopRightRadius: 30,
              top: 2,
              borderBottomLeftRadius: 30,
              borderBottomRightRadius: 30,
            }}
          >
            <View
              style={{
                marginTop: 10,
                marginLeft: 15,
                height: 50,
                width: 50,
                backgroundColor: "white",
                borderRadius: 80,
                padding: 10,
                alignItems: "center",
              }}
            >
              <Ionicons name="speedometer" size={24} color="black" />
            </View>
            <Text
              style={{
                flexDirection: "row",
                marginTop: 20,
                marginLeft: 11,
                color: "#6c6e72",
                fontSize: 20,
              }}
            >
              KMS driven
            </Text>
            <Text
              style={{
                flexDirection: "row",
                marginTop: 10,
                marginLeft: 12,
                color: "black",
                fontSize: 20,
                fontWeight: "500",
              }}
            >
              {kmsDriven}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: "#f3f5f7",
              height: 165,
              width: 120,
              marginLeft: 15,
              marginTop: 10,
              borderTopLeftRadius: 30,
              borderTopRightRadius: 30,
              top: 2,
              borderBottomLeftRadius: 30,
              borderBottomRightRadius: 30,
            }}
          >
            <View
              style={{
                marginTop: 10,
                marginLeft: 15,
                height: 50,
                width: 50,
                backgroundColor: "white",
                borderRadius: 80,
                padding: 10,
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons name="fuel" size={24} color="black" />
            </View>
            <Text
              style={{
                flexDirection: "row",
                marginTop: 20,
                marginLeft: 15,
                color: "#6c6e72",
                fontSize: 20,
              }}
            >
              Fuel
            </Text>
            <Text
              style={{
                flexDirection: "row",
                marginTop: 10,
                marginLeft: 15,
                color: "black",
                fontSize: 20,
                fontWeight: "500",
              }}
            >
              {selectedFuel}
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ marginBottom: 0, marginLeft: 15, fontSize: 30 }}>
            Price
          </Text>
          <View
            style={{
              height: 80,
              width: 300,
              backgroundColor: "#22262b",
              marginLeft: 20,
              borderRadius: 30,
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "white", alignSelf: "center", fontSize: 50 }}>
              ${predictedPrice}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
