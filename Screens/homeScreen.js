import React, { useState } from "react";
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import Header from "../Components/header.js";
import { carList1 } from "../constants/carlist1.js";
import { carList2 } from "../constants/carlist1.js";
import { cheverlot } from "../constants/cheverlot.js";
import { mini } from "../constants/mini.js";
import { honda } from "../constants/honda.js";
import { land } from "../constants/land.js";
import { mitsubishi } from "../constants/mitsubishi.js";
import { skoda } from "../constants/skoda.js";
import { volkswagen } from "../constants/volkswagen.js";
import { volvo } from "../constants/volvo.js";
import { jaguar } from "../constants/jaguar.js";
import { fiat } from "../constants/fiat.js";
import { mercedes } from "../constants/mercedes.js";
import { ford } from "../constants/ford.js";
import { hyundai } from "../constants/hyundai.js";
import { jeep } from "../constants/jeep.js";

export default function HomeScreen() {
  const { width, height } = Dimensions.get("screen");
  const navigation = useNavigation();
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  // const [selectedDate, setSelectedDate] = useState("");
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedFuel, setSelectedFuel] = useState(null);
  const [kmsDriven, setKmsDriven] = useState("");

  const handleCompanyPress = (companyName) => {
    setSelectedCompany(companyName === selectedCompany ? null : companyName);
    console.log(selectedCompany);
  };

  const handleModelPress = (modelName) => {
    setSelectedModel(modelName === selectedModel ? null : modelName);
    console.log(selectedModel);
  };

  const handleInputChange = (text) => {
    setSelectedDate(text);
  };

  const renderCompanyItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleCompanyPress(item.name)}>
      <View
        style={{
          height: 50,
          width: 100,
          backgroundColor:
            item.name === selectedCompany ? "#22262b" : "#c2ced4",
          marginHorizontal: 3,
          borderRadius: 50,
          elevation: 5,
          marginBottom: 10,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCarModelItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleModelPress(item.name)}>
      <View
        style={{
          height: 170,
          width: 100,
          backgroundColor: item.name === selectedModel ? "#22262b" : "#c2ced4",
          marginHorizontal: 3,
          borderRadius: 20,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text style={{ color: "white", fontWeight: "bold" }}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderCarList = () => {
    if (selectedCompany === "Cheverlot") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={cheverlot}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Honda") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={honda}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Hyundai") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={hyundai}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Fiat") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={fiat}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Jaguar") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={jaguar}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Jeep") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={jeep}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Land") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={land}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Mercedes") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={mercedes}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Mini") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={mini}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Ford") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={ford}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Mitsubishi") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={mitsubishi}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Skoda") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={skoda}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Volkswagen") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={volkswagen}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Volvo") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={volvo}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Ford") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={ford}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else if (selectedCompany === "Ford") {
      return (
        <FlatList
          showsHorizontalScrollIndicator={false}
          data={ford}
          horizontal={true}
          style={{ marginTop: 10 }}
          renderItem={renderCarModelItem}
        />
      );
    } else {
      // Render default car list or handle other companies
      return null;
    }
  };

  const handleYearPress = (year) => {
    setSelectedYear(year === selectedYear ? null : year);
  };

  const handleFuelSelection = (fuelType) => {
    setSelectedFuel(fuelType);
  };

  const handleKmsInput = (text) => {
    setKmsDriven(text);
  };

  const renderYearItem = ({ item }) => (
    <TouchableOpacity onPress={() => handleYearPress(item.year)}>
      <Text
        style={{
          backgroundColor: selectedYear === item.year ? "#22262b" : "#f3f3f3",
          color: selectedYear === item.year ? "white" : "black",
          height: 50,
          width: 50,
          elevation: 6,
          borderRadius: 50,
          textAlign: "center",
          textAlignVertical: "center",
          margin: 5,
        }}
      >
        {item.year}
      </Text>
    </TouchableOpacity>
  );

  

  return (
    <ScrollView>
      <View style={{ height, width, marginTop: 60 }}>
        <Header />
        <View style={{ marginLeft: 30, marginTop: 30 }}>
          <Text style={{ fontSize: 25, fontWeight: "800" }}>
            Select Company
          </Text>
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

        <View style={{ marginLeft: 30, marginTop: 20 }}>
          <Text style={{ fontSize: 25, fontWeight: "800" }}>
            Select Car Model
          </Text>
          {renderCarList()}
        </View>

        <View style={{ marginLeft: 30, marginTop: 20 }}>
          <Text style={{ fontSize: 25, fontWeight: "800" }}>
            Select Year of Purchase
          </Text>
          <FlatList
            data={[
              { year: 2023 },
              { year: 2022 },
              { year: 2021 },
              { year: 2020 },
              { year: 2019 },
              { year: 2018 },
            ]}
            horizontal={true}
            style={{ marginTop: 20 }}
            renderItem={renderYearItem}
            keyExtractor={(item) => item.year.toString()}
          />
          <FlatList
            data={[
              { year: 2017 },
              { year: 2016 },
              { year: 2015 },
              { year: 2014 },
              { year: 2013 },
              { year: 2012 },
            ]}
            horizontal={true}
            style={{ marginTop: 20 }}
            renderItem={renderYearItem}
            keyExtractor={(item) => item.year.toString()}
          />
        </View>

        <View style={{ marginHorizontal: 30, marginTop: 20 }}>
          <Text style={{ fontSize: 25, fontWeight: "800" }}>
            Select Fuel Type
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginHorizontal: 60,
            }}
          >
            <TouchableOpacity
              onPress={() => handleFuelSelection("Petrol")}
              style={{
                backgroundColor: selectedFuel === "Petrol" ? "black" : "white",
                elevation: 10,
                padding: 10,
                borderRadius: 20,
                marginTop: 10,
              }}
            >
              <Text
                style={{ color: selectedFuel === "Petrol" ? "white" : "black" }}
              >
                Petrol
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleFuelSelection("Diesel")}
              style={{
                backgroundColor: selectedFuel === "Diesel" ? "black" : "white",
                elevation: 10,
                padding: 10,
                borderRadius: 20,
                marginTop: 10,
              }}
            >
              <Text
                style={{ color: selectedFuel === "Diesel" ? "white" : "black" }}
              >
                Diesel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={{ marginHorizontal: 30, marginTop: 20 }}>
          <Text style={{ fontSize: 25, fontWeight: "800" }}>
            Enter kms driven
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TextInput
              style={{
                backgroundColor: "white",
                elevation: 5,
                padding: 10,
                borderRadius: 20,
                marginTop: 10,
                bottom: 45,
                width: "70%", // Adjust the width as needed
              }}
              placeholder="Enter kilometers"
              keyboardType="numeric"
              value={kmsDriven}
              onChangeText={handleKmsInput}
            />
            <TouchableOpacity
              onPress={() => {
                // Check if all necessary values are selected
                if (
                  selectedCompany &&
                  selectedModel &&
                  selectedYear &&
                  selectedFuel &&
                  kmsDriven
                ) {
                  // Navigate to the next screen and pass the values as parameters
                  navigation.navigate("detail", {
                    selectedCompany,
                    selectedModel,
                    selectedYear,
                    selectedFuel,
                    kmsDriven,
                  });
                } else {
                  // Show an alert or handle the case where not all values are selected
                  Alert.alert(
                    "Incomplete Selection",
                    "Please select all the options before proceeding."
                  );
                }
              }}
              style={{
                marginLeft: 10,
                marginTop: 20,
                marginBottom: 100,
                backgroundColor: "black",
                padding: 10,
                borderRadius: 20,
              }}
            >
              <Text style={{ color: "white" }}>Proceed</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
