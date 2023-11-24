import React, { useState } from "react";
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../Components/header.js";
import { carList1 } from "../constants/carlist1.js";
import { carList2 } from "../constants/carlist1.js";

export default function HomeScreen() {
  const { width, height } = Dimensions.get("screen");
  const navigation = useNavigation();
  const [selectedCompany, setSelectedCompany] = useState(null); // Initialize to null

  const handleCompanyPress = (companyName) => {
    setSelectedCompany(companyName === selectedCompany ? null : companyName);
    console.log(selectedCompany)
  };

  const renderCompanyItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleCompanyPress(item.name)}>
      <View
        style={{
          height: 50,
          width: 100,
          backgroundColor:
            item.name === selectedCompany ? "#c2ced4" : "#22262b",
          marginHorizontal: 3,
          borderRadius: 50,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ height, width, marginTop: 60 }}>
      <Header />
      <View style={{ marginHorizontal: 30, marginTop: 30 }}>
        <Text style={{ fontSize: 25, fontWeight: "800" }}>Select Company</Text>
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={carList1}
          horizontal={true}
          style={{
            marginTop: 15,
          }}
          renderItem={renderCompanyItem}
        />
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={carList2}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCompanyItem}
        />
      </View>
    </View>
  );
}
