import { StyleSheet, View, Text, Pressable, ActivityIndicator } from "react-native";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Colors } from "@/constants/Colors";

interface ThemeBtnProps {
  btnTitle: string;
   children?: React.ReactNode;
  onPress?: () => void;
  loadingBtn?: boolean;
}

const ThemeBtn: React.FC<ThemeBtnProps> = ({children, btnTitle, onPress, loadingBtn = false }) => {
  return (
    // <GestureHandlerRootView>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && { opacity: 0.7 }
        ]}
        onPress={onPress}
      >
        {loadingBtn ? (
  <ActivityIndicator color={Colors.red} />
) : (
  children ? children : <Text style={styles.buttonText}>{btnTitle}</Text>
)}

      </Pressable>
    // </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.themeBtn.backgroundColor,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: Colors.themeBtn.borderRadius,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    width: "100%",
    borderColor:Colors.themeBtn.borderColor,
    borderWidth:1
  },
  buttonText: {
    color: Colors.themeBtnTxt.color,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ThemeBtn;
