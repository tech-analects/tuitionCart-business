import { View, Text, StyleSheet, Pressable, FlatList, TouchableOpacity, Platform, RefreshControl, ActivityIndicator } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect, useNavigation } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiInstance from '@/app/interceptors';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useIsFocused } from '@react-navigation/native';

const enquiries = () => {
  const [activeTab, setActiveTab] = useState("New Enquiries");
  const [refreshing, setRefreshing] = useState(false);
   const [enquiries, setEnquiries] = useState([]);
   const [myEnquiries, setMyEnquiries] = useState([]);
    const [enquiriesLoading, setEnquiriesLoading] = useState(false);

     const getEnquires = async() => {
    try {
      setEnquiriesLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("fetch-new-enquiries", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response.data.data)
      setEnquiries(response.data.data.leads);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setEnquiriesLoading(false);
    }
  }

     const getMyEnquires = async() => {
    try {
      setEnquiriesLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("fetch-my-enquiries", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response.data.data)
      setMyEnquiries(response.data.data.pulledLeads);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setEnquiriesLoading(false);
    }
  }

  useEffect(()=>{
    if(activeTab == "New Enquiries"){
      getEnquires();
    }else{
      getMyEnquires();
    }
  },[activeTab])

  const onRefresh=async()=>{
    setRefreshing(true)
    if(activeTab == "New Enquiries"){
      await getEnquires();
    }
    else{
      await getMyEnquires();
    }
    setRefreshing(false)
  }

const isFocused = useIsFocused(); // ✅ to track current focus

  const navigation = useNavigation();
  useEffect(() => {
    const unsubscribe = navigation.addListener("tabPress", (e) => {
      if (isFocused) {
        getEnquires();
      }
    });

    return unsubscribe;
  }, [navigation, isFocused]);

    useFocusEffect(
    useCallback(() => {

      // You can fetch data or start listeners here
      // getJobsListing(0);
      getEnquires();
      return () => {
        // Cleanup code (remove listeners, stop timers, etc.)
      };
    }, [])
  );


const LeadCard = ({ item }) => (

  <View style={styles.card} >
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.full_name}</Text>
        <View style={styles.contactRow}>
          <Ionicons name="call-outline" size={16} color="#555" />
          <Text style={styles.contactText}>{item.phone}</Text>
        </View>
        <View style={styles.contactRow}>
          <Ionicons name="mail-outline" size={16} color="#555" />
          <Text style={styles.contactText}>{item.email}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.viewBtn} onPress={()=>router.push(`/enquiryDetails?id=${item.id}`)}>
        <Text style={styles.viewBtnText}>View Lead</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.detailsRow}>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Looking For</Text>
        <Text style={styles.detailValue}>{item.looking_for}</Text>
      </View>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Location</Text>
        <Text style={styles.detailValue}>{item.location}</Text>
      </View>
    </View>

    <View style={styles.detailsRow}>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Class Type</Text>
        <Text style={styles.detailValue}>{item.class_type || "NA"}</Text>
      </View>
      <View style={styles.detailBox}>
        <Text style={styles.detailLabel}>Lead Cost</Text>
         {
                item?.credits == "0"
                ?
                <Text style={styles.freeText}>Free</Text>
                :
        <Text style={[styles.detailValue, { color: "#001D34" }]}>
          {item.credits} Credits
        </Text>
              }
      </View>
    </View>
     {item.is_sold_out && (
              <View style={styles.overLayLead}>
                <Text style={styles.soldOutText}>Lead Sold out</Text>
              </View>
            )}
  </View>
);
  return (
    <SafeAreaView style={styles.bgMain}>
      <View style={styles.topPart}>
        {["New Enquiries", "My Enquiries"].map((item) => {
          const isActive = activeTab === item;
          return (
            <Pressable
              key={item}
              style={[
                styles.tab,
                isActive && {
                  backgroundColor: Colors.red,
                  borderRadius: 15,
                  // borderTopLeftRadius: item === "My Courses" ? 15 : 0,
                  // borderBottomLeftRadius: item === "My Courses" ? 15 : 0,
                  // borderTopRightRadius: item === "Completed Courses" ? 15 : 0,
                  // borderBottomRightRadius: item === "Completed Courses" ? 15 : 0,
                },
              ]}
              onPress={() => setActiveTab(item)}
            >
              <Text
                style={[
                  styles.tabText,
                  isActive && { color: "white", fontWeight: "bold" },
                ]}
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>
      
      {
        enquiriesLoading ?
        <ActivityIndicator size={'small'} color={Colors.red} style={{marginTop:50}}/>
        :
        activeTab == 'New Enquiries'
        ?
       <Animated.FlatList
       entering={FadeInDown.duration(500)} 
       refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>
       }
        data={enquiries}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <LeadCard item={item} />}
        contentContainerStyle={{ padding: 15 }}
        showsVerticalScrollIndicator={false}
         ListEmptyComponent={
          <Text style={styles.emptyText}>No new enquiries available</Text>
        }
      />
      :
       <Animated.FlatList
       entering={FadeInDown.duration(500)} 
       refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>
       }
        data={myEnquiries}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <LeadCard item={item} />}
        contentContainerStyle={{ padding: 15 }}
        showsVerticalScrollIndicator={false}
         ListEmptyComponent={
          <Text style={styles.emptyText}>No my enquirues available</Text>
        }
      />
      }
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  bgMain: {
    backgroundColor: "#fafafd",
    flex: 1,
    paddingHorizontal:10
  },
   freeText:{
    backgroundColor:'#28BAF9',
    borderRadius:5,
    paddingHorizontal:5,
    paddingVertical:2,
    fontSize:12,
    color:"#fff",
    width:'40%',
    textAlign:'center',
    justifyContent:'center',
    alignItems:'center'
  },
  topPart: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 15, // optional: if you want overall rounding
    overflow: "hidden", // to clip child radius
    marginHorizontal: 20,
    borderWidth: 1,
    borderColor: "#e2e2e2",
    marginTop:Platform.OS == "ios" ? -30 : 0,
  },
   tab: {
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 16,
    textAlign: "center",
    width: "50%",
    alignItems: "center",
    justifyContent: "center",
  },

  tabText: {
    color: "black",
    textAlign: "center",
  },
   card: {
    backgroundColor: "#fff",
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
   emptyText: {
    textAlign: "center",
    color: "#6C7278",
    marginTop: 20,
    fontStyle: "italic",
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
    overLayLead: {
    position: "absolute",
    top: 0,
    left: 0,
    backgroundColor: "#E2DCFF",
    opacity:0.95,
    width: "111%",
    height: "117%",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  soldOutText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
    backgroundColor: "#d62828",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
})

export default enquiries