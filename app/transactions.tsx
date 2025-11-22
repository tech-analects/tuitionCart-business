import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign, Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Colors } from '@/constants/Colors'
import ThemeBtn from '@/constants/ThemeBtn'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'

const myTransactions = () => {

     const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back(); // ✅ navigate back
    } else {
      console.log("No previous screen to go back to");
    }
  };


 const [transactions, setTransactions] = useState([]);
  const [transactionsLoading, setTransactionsLoading] = useState(false);

    const getTransactions = async() => {
    try {
      setTransactionsLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("my-transaction", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      setTransactions(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setTransactionsLoading(false);
    }
  }


  useEffect(() => {
    getTransactions();
  }, []);

  


  return (
    <View style={styles.bgMain}>
         <View style={styles.topPart}>
          <Feather name="arrow-left" size={24} 
            color={Colors.red}
            onPress={goBack}
          />
          <Text style={styles.pageName}>My Transactions</Text>
          <View>
            {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications}/> */}
          </View>
      </View>
      <View style={{padding:20}}>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Transactions History</Text>
        </View>
      <Text style={styles.subText}>
        Check all coin transactions history.
      </Text>

      <FlatList
        data={transactions}
        style={{marginTop:10}}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.rowCard}>
            {
                item.transaction_type == "Credit"
                ?
                <AntDesign name="arrow-down" size={24}  color={"green"}/>
                :
                <AntDesign name="arrow-up" size={24} color={Colors.red} />
            }
            <View>
           <Text style={{fontSize:14,fontWeight:600}}>{item.title}</Text>
           <Text style={{fontSize:12,fontWeight:500,color:"gray"}}>{item.descriptions}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No Transactions available</Text>
        }
      />
      </View>
    </View>
  )
}

export default myTransactions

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
  subText: {
    color: "#6C7278",
    fontSize: 13,
    marginTop: 10,
    marginBottom: 14,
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
  emptyText: {
    textAlign: "center",
    color: "#6C7278",
    marginTop: 20,
    fontStyle: "italic",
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