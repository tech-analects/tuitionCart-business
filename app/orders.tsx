import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign, Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Colors } from '@/constants/Colors'
import ThemeBtn from '@/constants/ThemeBtn'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'

const myOrders = () => {

     const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back(); // ✅ navigate back
    } else {
      console.log("No previous screen to go back to");
    }
  };

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

    const getOrders = async() => {
    try {
      setOrdersLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("my-orders", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      setOrders(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setOrdersLoading(false);
    }
  }


  useEffect(() => {
    getOrders();
  }, []);

const OrderCard = ({ item }) => (

  <View style={styles.card}>
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.transaction_id || "NA"}</Text>
        {/* <View style={styles.contactRow}>
          <Ionicons name="call-outline" size={16} color="#555" />
          <Text style={styles.contactText}>{item.phone}</Text>
        </View>
        <View style={styles.contactRow}>
          <Ionicons name="mail-outline" size={16} color="#555" />
          <Text style={styles.contactText}>{item.email}</Text>
        </View> */}
      </View>
      <View style={{backgroundColor:item.status_name == "Pending" ? "#e0a910ff" :"green",borderRadius:5,paddingHorizontal:8,paddingVertical:4}}>
                     
                             <Text style={{color:"white",fontSize:10,fontWeight:600}}>{item.status_name}</Text>
                             </View>
    </View>

    <View style={styles.detailsRow}>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>System Order Id</Text>
        <Text style={styles.detailValue}>{item.system_order_id}</Text>
      </View>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Pg Order Id</Text>
        <Text style={styles.detailValue}>{item.pg_order_id}</Text>
      </View>
    </View>

    <View style={styles.detailsRow}>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Amount</Text>
        <Text style={styles.detailValue}>{item.amount}</Text>
      </View>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Discount</Text>
        <Text style={styles.detailValue}>{item.discount || "NA"}</Text>
      </View>
    </View>
    <View style={styles.detailsRow}>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>GST</Text>
        <Text style={styles.detailValue}>{item.gst || "NA"}</Text>
      </View>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Total Amount	</Text>
        <Text style={styles.detailValue}>{item.
total_amount || "NA"}</Text>
      </View>
    </View>
  </View>
);


  return (
    <View style={styles.bgMain}>
         <View style={styles.topPart}>
          <Feather name="arrow-left" size={24} 
            color={Colors.red}
            onPress={goBack}
          />
          <Text style={styles.pageName}>My Orders</Text>
          <View>
            {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications}/> */}
          </View>
      </View>
      <View style={{padding:20}}>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Orders History</Text>
        </View>
      <Text style={styles.subText}>
        Check all your order history.
      </Text>
      {
        ordersLoading ?
        <ActivityIndicator size="large" color={Colors.red} style={{marginTop:20}} />
        : 
      <FlatList
        data={orders}
        style={{marginTop:10}}
        contentContainerStyle={{paddingHorizontal:5,paddingBottom:200}}
        keyExtractor={(item) => item.id}
          renderItem={({ item }) => <OrderCard item={item} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No Orders available</Text>
        }
      />
      }

      </View>
    </View>
  )
}

export default myOrders

const styles=StyleSheet.create({
   modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 30,
    width: "90%",
    height: "30%",
    justifyContent:'center',
  },
  bgMain:{
    backgroundColor:"#fafafd",
    flex:1
  },
   container: {
    flex: 1,
    backgroundColor: "#f9f9ff",
    padding: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#001D34",
  },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f4f1ff",
    marginVertical: 6,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    gap:10
  },
   card: {
    // backgroundColor: "#fff",
     backgroundColor: "#f4f1ff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  name: {
    color: "#D32F2F",
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 4,
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 2,
    gap: 6,
  },
  contactText: {
    color: "#444",
    fontSize: 13,
  },
  viewBtn: {
    borderWidth: 1,
    borderColor: "#D32F2F",
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  viewBtnText: {
    color: "#D32F2F",
    fontWeight: "600",
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  detailBox: {
    width: "48%",
  },
  detailLabel: {
    color: "#666",
    fontSize: 13,
    marginBottom: 2,
  },
  detailValue: {
    color: "#001D34",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyText: {
    textAlign: "center",
    color: "#6C7278",
    marginTop: 20,
    fontStyle: "italic",
  },
  subText: {
    color: "#6C7278",
    fontSize: 13,
    marginTop: 10,
    marginBottom: 14,
  },
   topPart: {
    backgroundColor: "#fff",
    // backgroundColor: "red",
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
    paddingHorizontal:20
  },
  leftside: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    // marginHorizontal: 20,
  },
  pageName: {
    fontSize: 20,
    fontWeight: "bold",
    color:Colors.red
  },
})