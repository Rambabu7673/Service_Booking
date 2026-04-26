import React from "react";
import { View, Text } from "react-native";

export default function ConfirmationScreen({ route }) {
  const service = route?.params?.service;
  const name = route?.params?.name;
  const address = route?.params?.address;
  const phone = route?.params?.phone;

  // Data match karna hai Aagr nhi mila to error dega
  if (!service) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>No Data Found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>✅ Booking Confirmed</Text>
      <Text>Service: {service?.name}</Text>
      <Text>Name: {name}</Text>
      <Text>Address: {address}</Text>
      <Text>Phone: {phone}</Text>
    </View>
  );
}
