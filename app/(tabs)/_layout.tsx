import { Redirect, Slot, Tabs } from "expo-router";
import { Image } from "react-native";
import { images } from "@/constants";

export default function TabsLayout() {
  const isAuthenticated = true;
  if(!isAuthenticated) return <Redirect href="/sign-in"/>
  return <Slot />
}

