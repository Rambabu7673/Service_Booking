import React, { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function BookingScreen({ route, navigation }) {
  const service = route.params.service;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  return (
    // Yeha form banate hai  booking ka
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Booking: {service.name}</Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Confirm"
        onPress={() =>
          navigation.navigate("Confirmation", { service, name, phone })
        }
      />
    </View>
  );
}
