import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
} from "react-native";

import { servicesData } from "../data/services";

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");

  const filtered = servicesData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  // Yeha sab service mill jaiyega 
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>Services</Text>

      <TextInput
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Detail", { service: item })}
            style={{
              flexDirection: "row",
              padding: 10,
              backgroundColor: "#eee",
              marginBottom: 10,
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 50, height: 50 }}
            />
            <View style={{ marginLeft: 10 }}>
              <Text>{item.name}</Text>
              <Text>₹ {item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
