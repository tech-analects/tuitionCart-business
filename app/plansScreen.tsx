// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, TextInput, Platform } from "react-native";
// import RenderHTML from "react-native-render-html";
// import axios from "axios";
// import apiInstance from "./interceptors";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { Feather } from "@expo/vector-icons";
// import { Colors } from "@/constants/Colors";
// import { useRouter } from "expo-router";

// const screenWidth = Dimensions.get("window").width;

// export default function PaymentPage() {
//   const [plans, setPlans] = useState([]);
//   const [selectedPlan, setSelectedPlan] = useState(null);
//   const [promo, setPromo] = useState("");

//   useEffect(() => {
//     fetchPlans();
//   }, []);

//   const fetchPlans = async () => {
//     try {
//          let formData = new FormData();
//       const token = await AsyncStorage.getItem("logged_in_user_token");
//       formData.append("token",token)
//       console.log(formData)
//        const response = await apiInstance.post(`view-membership`, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       console.log(response)
//       if(response.data.status){
//           setPlans(response.data.data);
//       }
//     } catch (err) {
//       console.log("Error fetching plans:", err);
//     }
//   };

//    const router = useRouter();
  
//       const goBack = () => {
//           if (router.canGoBack()) {
//               router.back(); // ✅ navigate back
//           } else {
//               console.log("No previous screen to go back to");
//           }
//       };

//   return (
//     <ScrollView style={styles.container}>
//         <View style={styles.topPart}>
//                 <Feather name="arrow-left" size={24}
//                     color={Colors.red}
//                     onPress={goBack}
//                 />
//                 <Text style={styles.pageName}>Choose a Plan</Text>
//                 <View>
//                     {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
//                 </View>
//             </View>
//       <Text style={styles.heading}>Choose a Plan</Text>

//       <View style={styles.planContainer}>
//         {plans.map((item) => (
//           <TouchableOpacity
//             key={item.id}
//             style={[styles.card, selectedPlan === item.id && styles.selectedCard]}
//             onPress={() => setSelectedPlan(item.id)}
//             activeOpacity={0.8}
//           >
//             <Text style={styles.planName}>{item.plan}</Text>
//             <Text style={styles.days}>{item.no_of_days} days - {item.no_of_coins} credits</Text>
//             <Text style={styles.price}>₹ {item.amount}</Text>

//             {/* Render HTML description */}
//             <RenderHTML
//               contentWidth={screenWidth - 60}
//               source={{ html: item.descriptions }}
//             />

//             {/* <View style={styles.chooseBtn(selectedPlan === item.id)}>
//               <Text style={styles.chooseText}>
//                 {selectedPlan === item.id ? "Selected" : "Choose This Plan"}
//               </Text>
//             </View> */}
//           </TouchableOpacity>
//         ))}
//       </View>

//       {/* ORDER SUMMARY */}
    //   <View style={styles.orderSummary}>
    //     <Text style={styles.orderHeading}>Order Summary</Text>

    //     <TextInput
    //       style={styles.input}
    //       placeholder="Do you have a promo code?"
    //       value={promo}
    //       onChangeText={setPromo}
    //     />

    //     <TouchableOpacity style={styles.applyBtn}>
    //       <Text style={styles.applyText}>Apply</Text>
    //     </TouchableOpacity>
    //   </View>

//       <View style={{ height: 40 }} />
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },

//   heading: {
//     fontSize: 22,
//     fontWeight: "700",
//     marginVertical: 10,
//     textAlign: "center",
//   },

//   planContainer: {
//     gap: 15,
//   },

//   card: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: "#ddd",
//     elevation: 3,
//   },

//   selectedCard: {
//     borderColor: "#007bff",
//     borderWidth: 2,
//   },

//   planName: {
//     fontSize: 20,
//     fontWeight: "700",
//     textAlign: "center",
//   },

//   days: {
//     textAlign: "center",
//     fontSize: 13,
//     marginVertical: 5,
//     color: "gray",
//   },

//   price: {
//     textAlign: "center",
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 10,
//   },

// //   chooseBtn: (selected) => ({
// //     marginTop: 10,
// //     padding: 10,
// //     borderRadius: 25,
// //     borderWidth: 1,
// //     borderColor: selected ? "#007bff" : "#aaa",
// //     alignItems: "center",
// //   }),

//   chooseText: {
//     fontWeight: "600",
//     color: "#333",
//   },

//   orderSummary: {
//     marginTop: 25,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: "#ddd",
//     borderRadius: 12,
//     backgroundColor: "#fafafa",
//   },

//   orderHeading: {
//     fontSize: 18,
//     fontWeight: "700",
//     marginBottom: 12,
//   },

//   input: {
//     borderWidth: 1,
//     borderColor: "#ddd",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 12,
//   },

//   applyBtn: {
//     backgroundColor: "#ff4d4d",
//     padding: 12,
//     borderRadius: 8,
//     alignItems: "center",
//   },

//   applyText: {
//     color: "#fff",
//     fontWeight: "700",
//   },
//    topPart: {
//           backgroundColor: "#fff",
//           flexDirection: "row",
//           justifyContent: "space-between",
//           alignItems: "center",
//           paddingVertical: 10,
//           shadowColor: "lightgrey",
//           shadowOffset: { width: 0, height: 0 },
//           shadowOpacity: 0.85,
//           shadowRadius: 2,
//           elevation: 5,
//           borderBottomColor: "lightgrey",
//           borderBottomWidth: 0.5,
//           paddingTop: Platform.OS === "android" ? 50 : 70,
//           paddingHorizontal: 20
//       },
//       pageName: {
//           fontSize: 20,
//           fontWeight: "bold",
//           color: Colors.red
//       },
// });


import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, useWindowDimensions, ScrollView, Platform, TextInput, TouchableOpacity } from "react-native";
import { TabView, TabBar } from "react-native-tab-view";
import RenderHTML from "react-native-render-html";
import axios from "axios";
import apiInstance from "./interceptors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Feather } from "@expo/vector-icons";
import { Colors } from "@/constants/Colors";
import { useRouter } from "expo-router";
import { ImagePaths } from "@/constants/ImagePaths";
import { Image } from "expo-image";

export default function PaymentPage() {
  const layout = useWindowDimensions();

  const [plans, setPlans] = useState([]);
  const [index, setIndex] = useState(0);
  const [routes, setRoutes] = useState([]);
  const [promo, setPromo] = useState("");


  useEffect(() => {
    fetchPlans();
  }, []);

   const router = useRouter();

    const goBack = () => {
        if (router.canGoBack()) {
            router.back(); // ✅ navigate back
        } else {
            console.log("No previous screen to go back to");
        }
    };

  const fetchPlans = async () => {
    try {
      const token = await AsyncStorage.getItem("logged_in_user_token");
      let formData = new FormData();
      formData.append("token", token);

      const res = await apiInstance.post(`view-membership`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.status) {
  const allPlans = res.data.data;
  setPlans(allPlans);

  const r = allPlans.map((p) => ({
    key: p.id,
    title: p.plan,
  }));

  setRoutes(r);

  // 🔥 auto-select Gold
  const goldIndex = allPlans.findIndex((p) => p.plan === "Gold");

  if (goldIndex !== -1) {
    setIndex(goldIndex);  // <-- Default selected tab = GOLD
  }
}

    } catch (err) {
      console.log("Error fetching plans:", err);
    }
  };

  const renderScene = ({ route }) => {
  const plan = plans.find((x) => x.id === route.key);
  if (!plan) return null;

  return (
    <ScrollView 
    //   style={{ paddingHorizontal: 10 }}
      contentContainerStyle={{ paddingBottom: 10 }}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={{
          margin: 10,
          borderRadius: 15,
          padding: 15,
          backgroundColor: "#fff",
          shadowColor: "lightgray",
          shadowOffset: { width: 0, height: 0 },
          shadowRadius: 5,
          shadowOpacity: 0.8,
          elevation: 2,
          borderWidth: 0.5,
          borderColor: "#e2e2e2",
        }}
      >
        <Text style={styles.planTitle}>{plan.plan}</Text>
        <Text style={styles.price}>₹ {plan.amount}</Text>
        <Text style={styles.days}>
          {plan.no_of_days} Days • {plan.no_of_coins} Credits
        </Text>

        <RenderHTML
          contentWidth={layout.width - 40}
          source={{ html: plan.descriptions }}
          tagsStyles={{
            ul: { paddingLeft: 18, marginBottom: 0 },
            li: { marginBottom: 6 },
            p: { marginBottom: 8 },
          }}
        />
      </View>
    </ScrollView>
  );
};


  return (

  <>
    <View style={styles.topPart}>
      <Feather name="arrow-left" size={24} color={Colors.red} onPress={goBack} />
      <Text style={styles.pageName}>Choose a Plan</Text>
      <View />
    </View>

    <ScrollView
    style={{paddingBottom:50}}
    contentContainerStyle={{ flexGrow: 1}}
      showsVerticalScrollIndicator={false}
    >
      {/* Give TabView a fixed usable height */}
      <View style={{ height: layout.height * 0.35 }}>
        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          renderTabBar={(props) => (
            <TabBar
              {...props}
              style={styles.tabBar}
              indicatorStyle={styles.indicator}
              activeColor="red"
              inactiveColor="#ffd6d6"
              labelStyle={styles.tabLabel}
            />
          )}
        />
      </View>

      {/* Order Summary section */}
      <View style={styles.summaryWrapper}>
        <Text style={styles.summaryTitle}>Order Summary</Text>

        <View style={styles.promoRow}>
          <TextInput
            style={styles.promoInput}
            placeholder="Do you have a promo code? Enter here"
            value={promo}
            onChangeText={setPromo}
          />
          <TouchableOpacity style={[styles.applyBtn,{backgroundColor:Colors.red}]}>
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tableBox}>
          <View style={styles.tableRow}>
            <Text style={styles.leftText}>
              TuitionCart - {plans[index]?.plan} |
              Validity - {plans[index]?.no_of_days} | {plans[index]?.no_of_coins} Credits
            </Text>
            <Text style={styles.rightText}>₹ {plans[index]?.amount}</Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={styles.leftText}>GST:</Text>
            <Text style={styles.rightText}>
              ₹ {(plans[index]?.amount * 0.18).toFixed(2)}
            </Text>
          </View>

          <View style={[styles.tableRow, styles.totalRow]}>
            <Text style={[styles.leftText, styles.totalText]}>Total:</Text>
            <Text style={[styles.rightText, styles.totalText]}>
              ₹ {(plans[index]?.amount * 1.18).toFixed(2)}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.payBtn}>
          <Text style={styles.payText}>Pay & Continue</Text>
        </TouchableOpacity>

        <View style={styles.secureRow}>
          <Feather name="lock" size={16} color="gray" />
          <Text style={{ marginLeft: 6, color: "gray" }}>100% SECURE PAYMENTS</Text>
        </View>

        <View style={styles.iconsRow}>
          <Image source={ImagePaths.visa} style={{width:350,height:80}}/>
          {/* <Text style={styles.iconBox}>VISA</Text>
          <Text style={styles.iconBox}>UPI</Text>
          <Text style={styles.iconBox}>GPay</Text>
          <Text style={styles.iconBox}>Paytm</Text>
          <Text style={styles.iconBox}>PhonePe</Text>
          <Text style={styles.iconBox}>MasterCard</Text>
          <Text style={styles.iconBox}>AMEX</Text> */}
        </View>
      </View>
    </ScrollView>
  </>
  );
}

const styles = StyleSheet.create({
    summaryWrapper: {
  marginTop: 20,
  marginBottom:50,
  padding: 20,
  backgroundColor: "#fff",
  borderRadius: 12,
  marginHorizontal: 10,
    shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2
    ,
    borderWidth: 0.5,
    borderColor: "#e2e2e2",
},

summaryTitle: {
  fontSize: 18,
  fontWeight: "700",
  textAlign: "center",
  marginBottom: 15,
},

promoRow: {
  flexDirection: "row",
  gap: 10,
  marginBottom: 15,
},

promoInput: {
  flex: 1,
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 8,
  paddingHorizontal: 12,
  paddingVertical: 10,
},

applyBtn: {
  borderWidth: 1,
  borderColor: "red",
  borderRadius: 8,
  paddingHorizontal: 18,
  justifyContent: "center",
},

applyText: {
  color: "red",
  fontWeight: "700",
},

tableBox: {
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 8,
  marginBottom: 20,
},

tableRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  padding: 12,
  borderBottomWidth: 1,
  borderBottomColor: "#eee",
},

leftText: {
  fontSize: 14,
  flex: 1,
},

rightText: {
  fontSize: 14,
  fontWeight: "700",
},

totalRow: {
  backgroundColor: "#f9f9f9",
},

totalText: {
  fontSize: 15,
  fontWeight: "900",
},

payBtn: {
  borderWidth: 1,
  borderColor: "red",
  paddingVertical: 14,
  alignItems: "center",
  borderRadius: 6,
  marginTop: 10,
},

payText: {
  color: "red",
  fontWeight: "700",
  fontSize: 16,
},

secureRow: {
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  marginVertical: 10,
},

iconsRow: {
  // flexDirection: "row",
  marginTop: 20,
  justifyContent:"center",
  alignItems:'center'
},

iconBox: {
  borderWidth: 1,
  borderColor: "#ddd",
  padding: 8,
  borderRadius: 6,
  marginRight: 10,
},

  tabBar: {
    backgroundColor: "red",
    margin: 10,
    borderRadius: 20,
    height: 45,
    overflow: "hidden",
  },
  indicator: {
    backgroundColor: "#fff",
    height: 40,
    width:'32%',
    margin: 2,
    borderRadius: 16,
  },
  tabLabel: {
    fontWeight: "700",
    fontSize: 14,
    color:'green'
  },
  planTitle: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  price: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  days: {
    textAlign: "center",
    fontSize: 14,
    marginBottom: 20,
    color: "gray",
  },
   topPart: {
        backgroundColor: "#fff",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 10,
        shadowColor: "lightgrey",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.85,
        shadowRadius: 2,
        elevation: 5,
        borderBottomColor: "lightgrey",
        borderBottomWidth: 0.5,
        paddingTop: Platform.OS === "android" ? 50 : 70,
        paddingHorizontal: 20
    },
    pageName: {
        fontSize: 20,
        fontWeight: "bold",
        color: Colors.red
    },
     chooseText: {
    fontWeight: "600",
    color: "#333",
  },

  orderSummary: {
    marginTop: 25,
    padding: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    backgroundColor: "#fafafa",
  },

  orderHeading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },

  applyBtn: {
    backgroundColor: "#ff4d4d",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  applyText: {
    color: "#fff",
    fontWeight: "700",
  },
});
