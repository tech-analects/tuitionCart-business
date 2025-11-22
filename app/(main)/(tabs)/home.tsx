import { View, Text, StyleSheet, ScrollView, Pressable, Platform, ActivityIndicator, RefreshControl, Linking, Alert, TouchableWithoutFeedback, TouchableOpacity } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Colors } from '@/constants/Colors'
import { BarChart,PieChart  } from 'react-native-gifted-charts';
import ThemeBtn from '@/constants/ThemeBtn';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserContext } from '@/app/UserContext';
import apiInstance from '@/app/interceptors';
import { Entypo, FontAwesome, FontAwesome5 } from '@expo/vector-icons';

export default function index() {


  const [loading,setLoading] = useState(false);
  const [giftedChartData,setGiftedChartData] = useState();
  const [data,setData] = useState();

  const usageData = [
  { value: 45, label: 'Jun 2025' },
  { value: 30, label: 'Jul 2025' },
  { value: 80, label: 'Aug 2025' },
  { value: 60, label: 'Sep 2025' },
  { value: 90, label: 'Oct 2025' },
  { value: 20, label: 'Nov 2025' },
];

const {loggedInUserType,setSeeYourProdileURL} = useContext(UserContext);

  const getEndPointAccToUserType=(userType)=>{
    switch(userType){
    case "10":
      return "user-dashboard";
    case "20":
      return "tutor-dashboard";
    case "30":
      return "institute-dashboard";
    default:
      return "institute-dashboard";
    }
  }

  //  const barColors = ["#4e73df", Colors.bg, "#36b9cc"];
   const barColors = [Colors.red];

// const giftedChartData = usageData.map((item, index) => ({
//   label: item.label,
//   value: item.value,
//   frontColor: barColors[index % barColors.length], // cycle through colors
// }));

 const logAllAsyncStorageItems = async () => {
      try {
        const keys = await AsyncStorage.getAllKeys();
        const stores = await AsyncStorage.multiGet(keys);
        console.log(keys)
        stores.forEach(([key, value]) => {
          try {
            const parsedValue = JSON.parse(value);
            console.log(`${key}:`, parsedValue);
          } catch (err) {
            console.log(`${key}:`, value); // fallback if not JSON
          }
        });
      } catch (error) {
        console.error("Failed to load AsyncStorage:", error);
      }
    };

     let getDashboardData=async()=>{
      try {
        setLoading(true);
         let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
      let url = getEndPointAccToUserType(loggedInUserType)
       const response = await apiInstance.post(`${url}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },


      });
      if(response.data.status){
        console.log(response);
        setData(response.data.data)
        setSeeYourProdileURL(response.data.see_profile)
        let data= response.data.data.chartLeads
        const ChartData = data?.dates ? Object.keys(data?.dates).map((key, index) => ({
  label: data.dates[key],
  value: data.leads_count[key],
  frontColor: barColors[index % barColors.length],
})) : [];
setGiftedChartData(ChartData)
      }
      } catch (error) {
        console.log(error)
      }
      finally{
        setLoading(false)
      }
    }

    useEffect(()=>{
      getDashboardData()
    },[])

      const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await getDashboardData();
    setRefreshing(false);
  };

  const openLearningNeed=async()=>{
    let canOpen = await Linking.canOpenURL('https://www.tuitioncart.com/search-tution')
    if(canOpen){
      await Linking.openURL("https://www.tuitioncart.com/search-tution")
    }
    else{
      Alert.alert("Oops, Cant open the URL now.")
    }
  }

  return (
    <SafeAreaView style={styles.bgMain}>
      {
        loading 
        ?
        <ActivityIndicator size={'small'} color={Colors.red} style={{marginTop:50}}/>
        :
     <ScrollView refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
       <View style={styles.topPart}>
        <View style={{flexDirection:"row",gap:5}}>
        <TouchableOpacity onPress={()=>router.push('/profile')} style={styles.numView}>
          <View style={{flexDirection:'row',justifyContent:'flex-start',alignItems:'center',gap:10}}>
          <View style={{backgroundColor:Colors.red,borderRadius:60,padding:8,paddingHorizontal:10}}>
            <FontAwesome name="user" size={16} color="white" />
          </View>
          <Text style={styles.titleNum}>{data?.profile_view || "NA"}</Text>
          </View>
          <View>
          <Text style={styles.titleCard}>Profile View</Text>
          <Text style={styles.titleSub}>People Visited Your Profile</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>router.push('/myCourses')} style={styles.numView}>
          <View style={{flexDirection:'row',justifyContent:'flex-start',alignItems:'center',gap:10}}>
          <View style={{backgroundColor:Colors.red,borderRadius:60,padding:8,paddingHorizontal:10}}>
              <FontAwesome5 name="book-open" size={14} color="white" />
          </View>
          <Text style={styles.titleNum}>{data?.courseSubscribedCount || "NA"}</Text>
          </View>
          <View>
          <Text style={styles.titleCard}>Courses Subscribed</Text>
          <Text style={styles.titleSub}>Manage courses here</Text>
          </View>
        </TouchableOpacity>
       
        </View>
        <TouchableOpacity onPress={()=>router.push('/locations')} style={[styles.numView,{width:'100%'}]}>
           <View style={{flexDirection:'row',justifyContent:'flex-start',alignItems:'center',gap:10}}>
          <View style={{backgroundColor:Colors.red,borderRadius:60,padding:6,paddingHorizontal:8}}>
            <Entypo name="location-pin" size={18} color="white" />
          </View>
          <Text style={styles.titleNum}>{data?.locationSubscribedCount || "NA"}</Text>
          </View>
          <View>
          <Text style={styles.titleCard}>Location Subscribed </Text>
          <Text style={styles.titleSub} >Manage locations here</Text>
          </View>
        </TouchableOpacity>
      </View>

        <View style={{ backgroundColor: '#fff', padding: 16,marginTop:10,marginHorizontal:10, borderRadius: 12, shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: "#e2e2e2", }}>

      <View style={{ marginBottom: 20 }}>

<View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
      <Text style={{ fontSize: 18, fontWeight: '600', marginBottom: 12 }}>
     Enquiries
      </Text>
      <Pressable 
      onPress={()=>router.push("/enquiries")} 
      // onPress={logAllAsyncStorageItems} 
      style={{borderColor:Colors.themeBtn.borderColor,borderWidth:Colors.themeBtn.borderWidth,borderRadius:Colors.themeBtn.borderRadius,padding:5}}>
        <Text style={Colors.themeBtnTxt}>View All</Text>
      </Pressable>
</View>
      <Text style={{ fontSize: 14, fontWeight: '500', marginVertical: 20 }}>
     This chart shows the daily inquiry lead flow over the past 15 days.
      </Text>
      </View>

      <BarChart
        data={giftedChartData}
        barWidth={20}
        frontColor={Colors.red}
        yAxisTextStyle={{ color: 'gray',fontSize:10 }}
        xAxisLabelTextStyle={{ color: 'gray',marginTop:7, fontSize: 10,transform:[{rotate:"-20deg"}] }}
        spacing={40}
        barBorderTopLeftRadius={8}
        barBorderTopRightRadius={8}
        noOfSections={5}
        yAxisThickness={1}
        xAxisThickness={1}
        showValuesAsTopLabel
        topLabelTextStyle={{color:'gray',fontSize:12}}
        // showYAxisIndices
        xAxisColor={"lightgray"}
        yAxisColor={"lightgray"}
        // barMarginBottom={5}
      />
    </View>
     </ScrollView>
      }

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
 bgMain: {
    backgroundColor: "#fafafd",
    flex: 1,
    paddingHorizontal:10,
        paddingTop:Platform.OS == "ios" ? -30 :0,
  },
  topPart:{
    // flexDirection:'row',
    justifyContent:'space-between',
    gap:3,
    padding:10
  },
  numView:{
    backgroundColor:'#ffffff',
    width:"50%",
    gap:10,
    borderRadius:10,
    padding:15,
    shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2
    ,
    borderWidth: 0.5,
    borderColor: "#e2e2e2",
  },
  titleCard:{
    fontSize:16,
    color:'#000',
    fontWeight:600
  },
  titleNum:{
    fontSize:24,
    color:'#000',
    fontWeight:800,
    padding:10
  },
  titleSub:{
    fontSize:12,
    color:'gray',
    fontWeight:500,
  },
})