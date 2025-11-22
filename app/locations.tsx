import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput, ActivityIndicator, Keyboard, Alert, RefreshControl } from 'react-native'
import React, { use, useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { Colors } from '@/constants/Colors'
import ThemeBtn from '@/constants/ThemeBtn'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'
import debounce from "lodash.debounce";
import Toast from 'react-native-toast-message'
import CustomAlert from '@/constants/CustomAlert'

const myLocations = () => {

     const router = useRouter();

  const goBack = () => {
    if (router.canGoBack()) {
      router.back(); // ✅ navigate back
    } else {
      console.log("No previous screen to go back to");
    }
  };

  const [locations, setLocations] = useState([]);
    const [locationsLoading, setLocationsLoading] = useState(false);
    const [locationToDelete, setLocationToDelete] = useState(null);
    const [locationToDeleting, setLocationToDeleting] = useState(false);


  const getLocations = async() => {
    try {
      setLocationsLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      // const trimmedToken = token
      //   .replace("ExponentPushToken[", "")
      //   .replace("]", "");
      // formdata.append("token", trimmedToken);
      console.log(formdata)
      const response = await apiInstance.post("my-locations", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      setLocations(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setLocationsLoading(false);
    }
  }

  useEffect(()=>{
    getLocations();
  },[]);

  const confirmDelete = () => {
  return new Promise((resolve) => {
    Alert.alert(
      "Alert",
      "Do you really want to delete this location?",
      [
        {
          text: "Cancel",
          style: "cancel",
          onPress: () => resolve(false),
        },
        {
          text: "OK",
          onPress: () => resolve(true),
        },
      ]
    );
  });
};

  const handleDelete = async(id: string) => {
    // setLocations((prev) => prev.filter((course) => course.id !== id));
    console.log(id)
    try {
       const isConfirmed = await confirmDelete();
    if (!isConfirmed) return; // user cancelled
    setLocationToDeleting(true)
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
        formdata.append("token", userTok);
        formdata.append("user_id", userId);
        formdata.append("location_id", id);
      console.log(formdata)
      const response = await apiInstance.post("my-locations/delete", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      let updatedLocations = locations.filter(location => location.location_id !== id);
      setLocations(updatedLocations);
      showToast("Location deleted successfully");
      }
    } catch (error) {
      console.log(error)
      showErrToast("Failed to delete location. Please try again.");
    }
    finally{
      setLocationToDelete(null)
      setLocationToDeleting(false)
    }
  };

   const [suggestions, setSuggestions] = useState([]);
  const [showList, setShowList] = useState(false);
  const [locationAdding, setLocationAdding] = useState(false);
  const [query, setQuery] = useState("");
  const [queryId, setQueryId] = useState("");

   const debouncedSearch = useRef(debounce((text) => handleSearch(text), 500)).current;

  const handleSearch = async (text) => {
  setQuery(text);

  if (text.length < 3) {
    setSuggestions([]);
    return;
  }

  try {
    const res = await fetch(`https://www.tuitioncart.com/json-location-autocomplete?searchTerm=${text}`);
    const data = await res.json();

    // data is an array of { id, text }
    const list = data.map((item) => ({
      id: item.id,
      title: item.text, // match your dropdown field
    }));

    setSuggestions(list);
    setShowList(true);
  } catch (e) {
    console.log("Error fetching locations:", e);
  }
};

 const showToast = (msg) => {
    Toast.show({
      type: "success",
      text2: "Success",
      text1: msg,
      position: "top",
    });
  };

  const showErrToast = (msg) => {
    // ToastAndroid.show(
    //   "Status of the user has been changed.",
    //   ToastAndroid.LONG,
    // );
    Toast.show({
      type: "error",
      text2: "Error",
      text1: msg,
      position: "top",
    });
  };

  const handleAddLocation = async() => {
    try {
      setLocationAdding(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
        formdata.append("token", userTok);
        formdata.append("user_id", userId);
        formdata.append("location_id", queryId);
      console.log(formdata)
      const response = await apiInstance.post("my-locations/store", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      getLocations();
      setLocationModal(false);
      setQuery("");
      setQueryId("");
      setSuggestions([]);
      setShowList(false);
      showToast("Location added successfully");
      }
    } catch (error) {
      console.log(error)
      showErrToast("Failed to add location. Please try again.");
    }
    finally{
      setLocationAdding(false)
    }
  };

  const [locationModal, setLocationModal] = useState(false);

   const locationModals = (
    <Modal
      visible={locationModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setLocationModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:0,paddingBottom:10,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
            <Text style={{fontSize:18,color:Colors.red,fontWeight:600}}>Add New Location</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={()=>setLocationModal(false)}/>
          </View>

          {/* Feedback Input */}
          <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Search or Enter location</Text>
                      <TextInput
                        placeholder='Enter Location'
                        placeholderTextColor="gray"
                        style={Colors.inputbox}
                        value={query}
                         onChangeText={(text) => {
      setQuery(text);
      setShowList(true);
      debouncedSearch(text);
    }}
                      />
                    </View>
                    {showList && suggestions.length > 0 && (
    <View
      style={{
        position: "absolute",
        top: 150,
        left: 0,
        right: 0,
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        maxHeight: 200,
        zIndex: 1001,
        elevation: 5,
        marginHorizontal:20
      }}
    >
      <FlatList
        data={suggestions}
        keyExtractor={(item) => item.id.toString()}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              paddingVertical: 10,
              paddingHorizontal: 12,
              borderBottomWidth: 1,
              borderBottomColor: "#eee",
            }}
            onPress={() => {
              setQuery(item.title);
              setQueryId(item.id);
              console.log(item)
              setShowList(false);
              Keyboard.dismiss();
            }}
          >
            <Text style={{ color: "#333" }}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )}
         
          <ThemeBtn btnTitle={"Submit "} loadingBtn={locationAdding} onPress={handleAddLocation} />
        </View>
      </View>
    </Modal>
  );

    const [refreshing,setRefreshing] = useState(false)

  const onRefresh=async()=>{
    setRefreshing(true);
    await getLocations();
    setRefreshing(false);

  }

  return (
    <View style={styles.bgMain}>
         <View style={styles.topPart}>
          <Feather name="arrow-left" size={24} 
            color={Colors.red}
            onPress={goBack}
          />
          <Text style={styles.pageName}>My Locations</Text>
          <View>
            {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications}/> */}
          </View>
      </View>
      {
        locationsLoading ? (
          <ActivityIndicator size="small" color={Colors.red} style={{marginTop:20}} />
        ) 
        :
      <View style={{padding:20}}>
        <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Manage locations</Text>
    {
      locations.length >= 150 ? null :
      <Entypo name="squared-plus" size={24} color={Colors.red}  onPress={()=>setLocationModal(true)}/>
    }
        </View>
      <Text style={styles.subText}>
        Please specify all locations/classes that you provide (up to 150)
      </Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.headerText, { flex: 4 }]}>Location</Text>
        <Text style={[styles.headerText, { flex: 1, textAlign: "center" }]}>
          Action
        </Text>
      </View>

      <FlatList
        data={locations}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
        keyExtractor={(item) => item.location_id}
        renderItem={({ item }) => (
          <View style={styles.rowCard}>
            <Text style={[styles.courseText, { flex: 4 }]}>{item.location_name}</Text>
            {
              locationToDelete == item.location_id && locationToDeleting ? (
                <ActivityIndicator size="small" color={Colors.red} style={{flex:1,alignItems:'center'}} />
              ) :
            <TouchableOpacity
              style={[styles.actionBtn, { flex: 1 }]}
              onPress={() => {handleDelete(item.location_id);setLocationToDelete(item.location_id);console.log(item.location_id)}}
            >
              <Ionicons name="trash-outline" size={20} color="#d62828" />
            </TouchableOpacity>
            }
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No locations available</Text>
        }
      />
      </View>
      }
      {locationModals}
      {/* <CustomAlert
  visible={true}
  message="Do you really want to delete this language?"
  onCancel={() => console.log(false)}
  onConfirm={()=>console.log("hello")}
/> */}
    </View>
  )
}

export default myLocations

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
    height: "auto",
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
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#E7E9F0",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  headerText: {
    fontWeight: "600",
    color: "#001D34",
    fontSize: 13,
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
  },
  courseText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#001D34",
  },
  feeText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  actionBtn: {
    alignItems: "center",
    justifyContent: "center",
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