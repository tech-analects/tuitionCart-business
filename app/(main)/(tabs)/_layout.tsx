import React, { useContext, useState } from "react";
import {
  AntDesign,
  Entypo,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Fontisto,
  Foundation,
  Ionicons,
  MaterialCommunityIcons,
  Octicons,
} from "@expo/vector-icons";
import {
  Text,
  View,
  Animated,
  TouchableOpacity,
  StyleSheet,
  Image,
  Pressable,
  Platform,
  StatusBar,
} from "react-native";
import { Tabs, useRouter } from "expo-router";
import { ImagePaths } from "@/constants/ImagePaths";
// import { UserContext } from "../../UserContext";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Colors } from "@/constants/Colors";
import { UserContext } from "@/app/UserContext";


export default function TabLayout() {

  const navigation = useNavigation();

  const { setIsLoggedIn,loggedInUserType } = useContext(UserContext);
  // let loggedInUserType = "10";
    // const hideTabBar = loggedInUserType == "10" ? true : false

  const router = useRouter();









  return (
    // <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
    //   {/* Tabs (Content of the app) */}
    // </View>
    <>
    <StatusBar barStyle={"dark-content"} />
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors.red,
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: "bold",
          },
           tabBarStyle: {
          // position: "absolute",   // make it float
          // backgroundColor: "rgba(255,255,255,0.8)", // transparent white
          backgroundColor: "#fff", // transparent white
          // bottom:20,
          // borderRadius: 40,
          // marginHorizontal: 20,
          // marginBottom: 20,
          height: 80,
          paddingBottom:20,
          shadowOffset: { width: 0, height: 5 },
          shadowColor: "black",
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 5,
        },
          // headerLeft: () => <DrawerButton />,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color, focused }) => {
              return focused ? (
                <>
                  <Foundation name="home" size={28} color={color} />
                 
                </>
              ) : (
                <Octicons name="home" size={24} color={color} />
              );
            },
            headerTitle: () => (
              <Image
                source={ImagePaths.logo} // <-- change path as needed
                style={{ width: 130, height: 50, resizeMode: "contain" }}
              />
            ),
            headerTitleAlign: "center",
            headerShown: true,
            headerStyle: { backgroundColor: "#fff", shadowColor: Colors.bg,height:100 },
            headerLeft: () => (
              <TouchableOpacity
                // onPress={toggleDrawer}
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ paddingHorizontal: 20 }}
              >
                {/* <Entypo name="menu" size={30} color="#fff" /> */}
               <Ionicons name="menu" size={28} color={Colors.red} />
              </TouchableOpacity>
            ),
            // headerRight: () => (
            //   <TouchableOpacity onPress={goToNotifications} style={styles.icon}>
            //     <Fontisto name="bell" size={22} color="#fff" />
            //     {/* <FontAwesome name="bell" size={18} color="#fff" /> */}
            //   </TouchableOpacity>
            // ),
          }}
        />
       

 <Tabs.Screen
          name="enquiries"
          options={{
            title: "Enquiries",
            tabBarIcon: ({ color, focused }) => {
              return focused ? (
                <>
                 
                  <Entypo name="briefcase" size={24} color={color} />
                </>
              ) : (
                <Ionicons name="briefcase-outline" size={24} color={color} />
              );
            },
            headerStyle: {
              height: 100,
              backgroundColor: "#fff",
              shadowColor: "#000",
              // borderBottomLeftRadius: 30,
              // borderBottomRightRadius: 30,
            },
              headerTitleAlign: "center",
             headerTitle: () => (
              <Text style={{ color: Colors.red, fontSize: 20, fontWeight: "500" }}>My Enquiries</Text>
            ),
            headerLeft: () => (
              <TouchableOpacity
                // onPress={toggleDrawer}
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ paddingHorizontal: 20 }}
              >
               <Ionicons name="menu" size={24} color={Colors.red} />
              </TouchableOpacity>
            ),
            //  headerRight: () => (
            //   <TouchableOpacity
            //     style={{ paddingHorizontal: 20 }}
            //     onPress={goToNotifications}
            //   >
            //      <Fontisto name="bell" size={22} color="#fff" />
            //   </TouchableOpacity>
            // ),
          }}
        />

        <Tabs.Screen
          name="myCourses"
          options={{
            title: "Courses",
            tabBarIcon: ({ color, focused }) => {
              return focused ? (
                <>
                 
                  <FontAwesome5 name="book-open" size={24} color={color} />
                </>
              ) : (
                <Feather name="book-open" size={24} color={color} />
              );
            },
            headerStyle: {
              height: 100,
              backgroundColor: "#fff",
              shadowColor: "#000",
              // borderBottomLeftRadius: 30,
              // borderBottomRightRadius: 30,
            },
              headerTitleAlign: "center",
           headerTitle: () => (
              <Text style={{ color: Colors.red, fontSize: 20, fontWeight: "500" }}>Courses</Text>
            ),
            headerLeft: () => (
              <TouchableOpacity
                // onPress={toggleDrawer}
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ paddingHorizontal: 20 }}
              >
                <Ionicons name="menu" size={24} color={Colors.red} />
              </TouchableOpacity>
            ),
          }}
        />
       
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, focused }) => {
              return focused ? (
                <>
                 
                  <Ionicons name="person-sharp" size={24} color={color} />
                </>
              ) : (
                <FontAwesome6 name="user" size={24} color={color} />
              );
            },
            headerStyle: {
              height: 100,
              backgroundColor: "#fff",
              shadowColor: "#000",
              // borderBottomLeftRadius: 30,
              // borderBottomRightRadius: 30,
            },
              headerTitleAlign: "center",
             headerTitle: () => (
              <Text style={{ color: Colors.red, fontSize: 20, fontWeight: "500" }}>Profile</Text>
            ),
            headerLeft: () => (
              <TouchableOpacity
                // onPress={toggleDrawer}
                onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                style={{ paddingHorizontal: 20 }}
              >
               <Ionicons name="menu" size={24} color={Colors.red} />
              </TouchableOpacity>
            ),
            //  headerRight: () => (
            //   <TouchableOpacity
            //     style={{ paddingHorizontal: 20 }}
            //     onPress={goToNotifications}
            //   >
            //      <Fontisto name="bell" size={22} color="#fff" />
            //   </TouchableOpacity>
            // ),
          }}
        />
      </Tabs>
    </>
  );
}

const styles = StyleSheet.create({
  imgBg: {
    borderRadius: 40,
    padding: 7,
    borderTopWidth: 2, // Top border width
    borderRightWidth: 2, // Right border width
    borderBottomWidth: 2, // Bottom border width
    borderLeftWidth: 2, // Left border width
    borderTopColor: "lightgrey", // Top border in red
    borderRightColor: "lightgrey", // Right border in green
    borderBottomColor: "lightgrey", // Bottom border in blue
    borderLeftColor: "#0069cb", // Left border in blue
    transform: [{ rotate: "-45deg" }],
  },
  menuIcons: {
    width: 20,
    alignSelf: "center",
  },
  icon: {
    // backgroundColor: "rgba(151, 199, 255, 0.32)",
    height: 40,
    width: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    marginRight:10
  },
  options: {
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 8,
  },
  rightTop: {
    flexDirection: "row",
    // justifyContent: "space-between",
    alignItems: "center",
    width: "80%",
    gap: 10,
    paddingHorizontal: 10,
  },
  line: {
    marginVertical: 20,
    marginTop: 20,
    width: "90%",
    borderColor: "#EDF1F3",
    borderWidth: 1,
    alignSelf: "center",
    flexDirection: "row",
  },
  img: {
    borderRadius: 50,
    height: 60,
    width: 60,
    transform: "rotate(45deg)",
  },
  name: {
    color: "black",
    fontSize: 16,
    fontWeight: "bold",
  },
  nameView: {
    gap: 5,
  },
  role: {
    color: "#0069cb",
    fontSize: 13,
    fontWeight: 600,
  },
  numPercent: {
    backgroundColor: "#fff",
    position: "absolute",
    left: -10,
    bottom: 0,
    color: "#000",
    fontSize: 10,
    paddingHorizontal: 10,
    borderColor: "grey",
    borderWidth: 0.5,
    fontWeight: "bold",
    transform: "rotate(45deg)",
  },
});
