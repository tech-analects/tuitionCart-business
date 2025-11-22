import { Colors } from "@/constants/Colors";
import { ImagePaths } from "@/constants/ImagePaths";
import { AntDesign, Entypo, FontAwesome, FontAwesome5, FontAwesome6, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { DrawerActions } from "@react-navigation/native";
import { useRouter } from "expo-router";
import { use, useContext } from "react";
import {  Alert, Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Image } from 'expo-image';
import { UserContext } from "../UserContext";
// import { UserContext } from "../UserContext";

export default function CustomDrawerContent({ navigation }) {
  const router = useRouter();
  const goToScreen = (path) => {
      router.push(path)
    navigation.dispatch(DrawerActions.closeDrawer());
  };
  const goToTabsScreen = (path) => {
    console.log(path)
    router.push(path);
    // navigation.dispatch(DrawerActions.closeDrawer());
  };

  const itemStyles = {
    labelStyle: { fontSize: 15, fontWeight: "600", color: "#333" },
    style: { backgroundColor: "transparent" },
  };

  // let loggedInUserType = "10";

  const { logout, loggedInUserName,loggedInUserImg,loggedInUserType,seeYourProdileURL } = useContext(UserContext);

  const openProfilePageOnBrowser=async()=>{
    let CanOpenProf = await Linking.canOpenURL(seeYourProdileURL);
    if(CanOpenProf){
      Linking.openURL(seeYourProdileURL)
    }
    else{
      Alert.alert("Can't open your profile.")
    }
  }

  const goToUrl = async (url) => {
    try {
      const supported = await Linking.canOpenURL(`https://${url}`);

      if (supported) {
        await Linking.openURL(`https://${url}`);
      } else {
        Alert.alert("Error", `Can't open this URL: ${url}`);
      }
    } catch (error) {
      console.error("Failed to open URL:", error);
    }
  };


  return (
    <>
      <DrawerContentScrollView>
        {/* Profile Section */}
        <View style={styles.topSection}>
          <Text style={styles.welCome} onPress={()=>goToScreen("/profile")}>{loggedInUserName || "User"}</Text>
          <Entypo
            name="cross"
            size={22}
            color={Colors.red}
            onPress={() => navigation.dispatch(DrawerActions.closeDrawer())}
          />
        </View>

        <View style={styles.hr} />
        {/* <DrawerItem
        {...itemStyles}
        label="Plans"
        onPress={() => goToScreen("planScreen")}
        icon={({ size }) => (
          <MaterialIcons name="subscriptions" size={size} color={Colors.bg} />
        )}
      /> */}

        {/* Drawer Items */}
       
        <DrawerItem
          {...itemStyles}
          label="My Enquiries"
          onPress={() => goToScreen("enquiries")}
          icon={({ size }) => (
             <View style={{width:20,alignItems:'center'}}>
               <FontAwesome5 name="users" size={20} color={Colors.red} />
             </View>
          )}
        />
          <DrawerItem
            {...itemStyles}
            label="My Dashboard"
            onPress={() => goToScreen("home")}
            icon={({ size }) => (
               <View style={{width:20,alignItems:'center'}}>
                 <Entypo name="home" size={20} color={Colors.red} />
               </View>
            )}
          />
            
            <DrawerItem
              {...itemStyles}
              label={loggedInUserType == "20" ? "My Classes" : "My Courses"}
              onPress={() => goToScreen("myCourses")}
              icon={({ size }) => (
                 <View style={{width:20,alignItems:'center'}}>
                   <FontAwesome5 name="book-open" size={20} color={Colors.red} />
    
                 </View>
              )}
            />
            <DrawerItem
              {...itemStyles}
              label="My Locations"
              onPress={() => goToScreen("locations")}
              icon={({ size }) => (
                 <View style={{width:20,alignItems:'center'}}>
                   <FontAwesome name="map" size={20} color={Colors.red} />
                 </View>
              )}
            />
            <DrawerItem
              {...itemStyles}
              label="My Orders"
              onPress={() => goToScreen("orders")}
              icon={({ size }) => (
                 <View style={{width:20,alignItems:'center'}}>
                   <Entypo name="shopping-bag" size={20} color={Colors.red} />
                 </View>
              )} 
            />
            <DrawerItem
              {...itemStyles}
              label="My Transactions"
              onPress={() => goToScreen("transactions")}
              icon={({ size }) => (
                 <View style={{width:20,alignItems:'center'}}>
                   <FontAwesome name="rupee" size={24} color={Colors.red} />
                 </View>
              )}
            />
          <DrawerItem
            {...itemStyles}
            label="My Reviews"
            onPress={() => goToScreen("profileReview")}
            icon={({ size }) => (
                <View style={{width:20,alignItems:'center'}}>
                <AntDesign name="star" size={20} color={Colors.red} />
              </View>
            )}
          />
          {/* <DrawerItem
            {...itemStyles}
            label="My Posted Questions"
            onPress={() => goToScreen("jobs")}
            icon={({ size }) => (
               <View style={{width:20,alignItems:'center'}}>
                 <FontAwesome name="question" size={24} color={Colors.red} />
               </View>
            )}
          />
          <DrawerItem
            {...itemStyles}
            label="My Posted Answers"
            onPress={() => goToScreen("jobs")}
            icon={({ size }) => (
               <View style={{width:20,alignItems:'center'}}>
                 <Entypo name="message" size={24} color={Colors.red} />
               </View>
            )}
          /> */}
          <DrawerItem
            {...itemStyles}
            label="My Tickets"
            onPress={() => goToScreen("tickets")}
            icon={({ size }) => (
               <View style={{width:20,alignItems:'center'}}>
                 <Entypo name="ticket" size={24}  color={Colors.red} />
               </View>
            )}
          />
          {
            loggedInUserType !== "10" &&
          <DrawerItem
            {...itemStyles}
            label="See your Profile"
            onPress={openProfilePageOnBrowser}
            icon={({ size }) => (
               <View style={{width:20,alignItems:'center'}}>
                 <FontAwesome6 name="globe" size={20} color={Colors.red} />
               </View>
            )}
          />
          }
       </DrawerContentScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  btPart: {
    // width:"100%",
    // height:50,
    padding: 10,
    paddingHorizontal:10,
    paddingBottom:40,
    flexDirection: 'row',
    justifyContent: 'space-around',

  },
  topSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingRight: 10,
  },
    welCome:{
    color:'#000',
    fontSize:20,
    fontWeight:800,
    margin:10
  },
  lastLog:{
    color:'gray',
    fontSize:14,
    fontWeight:500
  },
  hr: {
    borderColor: "lightgray",
    borderWidth: 0.5,
    marginVertical: 20,
  },
  rightTop: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    gap: 10,
    paddingHorizontal: 10,
  },
  imgBg: {
    borderRadius: 40,
    padding: 7,
    borderWidth: 2,
    transform: [{ rotate: "-45deg" }],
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
    fontSize: 13,
    fontWeight: "600",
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
