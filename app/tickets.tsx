import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput, RefreshControl, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import { useNavigation } from '@react-navigation/native'
import ThemeBtn from '@/constants/ThemeBtn'
import { Dropdown } from 'react-native-element-dropdown'
import * as ImagePicker from 'expo-image-picker';
import apiInstance from './interceptors'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router'
import Toast from 'react-native-toast-message'
import { Image } from 'expo-image'

const myTickets = () => {

    const [tickets, setTickets] = useState([]);
    const [ticketsLoading, setTicketsLoading] = useState(false);
    const [storingTickets, setStoringTickets] = useState(false);
    const [ticketDetailsLoading, setTicketDetailsLoading] = useState(false);

  const handleDelete = (id: string) => {
    setLangs((prev) => prev.filter((lng) => lng.id !== id));
  };

  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };

  const [ticketCreateModal, setTicektCreateModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [viewTicketCreateModal, setViewTicektCreateModal] = useState(false);
  const [viewTicketId, setViewTicketId] = useState();
  const [ticketDetails, setTicketDetails] = useState(null);

  const onRefresh=async()=>{
    setRefreshing(true)
    await getTickets();
    setRefreshing(false)
  }
  
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [frmError,setFrmError] = useState({
    subject:'',
    description:''
  });
  // useEffect(()=>{
  //   console.log("View Ticket ID:",viewTicketId)
  //   if(viewTicketId){
  //     getTicketsDetails();
  //   }
  // },[viewTicketId])

  

    const [file,setFile] = useState(null)

 const pickImage = async () => {

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });

  if (!result.canceled) {
    setFile(result.assets[0]);
    console.log(result.assets[0])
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



  const getTickets = async() => {
    try {
      setTicketsLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("tickets", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      setTickets(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setTicketsLoading(false);
    }
  }

  const storeTickets = async() => {
    try {
      if(subject.trim() === ''){
        setFrmError((prev)=>({...prev,subject:true}));
        return;
      }
      if(description.trim() === ''){
        setFrmError((prev)=>({...prev,description:true}));
        return;
      }
      setStoringTickets(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
        formdata.append("subject", subject);
        formdata.append("description", description);
         if (file) {
        formdata.append("attachment_image[]", {
          uri: file.uri,
          name: file.name || "profile.jpg",
          type: file.mimeType || "image/jpeg", // or imageFile.type
        });
      }
      console.log(formdata)
      const response = await apiInstance.post("tickets/store", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      showToast(response.data.message);
      setTicektCreateModal(false);
      setSubject('');
      setDescription('');
      setFile(null);
      getTickets();
      }
      
    } catch (error) {
      console.log(error)
      showErrToast("Failed to create ticket. Please try again.");
    }
    finally{
      setStoringTickets(false);
    }
  }

  useEffect(()=>{
    getTickets();
  },[])

  const goToTicketDetails = (id:string) => {
    router.push(`/ticketDetails?id=${id}`);
  }

  

   const ticektModal = (
    <Modal
      visible={ticketCreateModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setTicektCreateModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:20,paddingBottom:10,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
            <Text style={{fontSize:18,color:Colors.red,fontWeight:600}}>Create a new Ticket</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={()=>setTicektCreateModal(false)}/>
          </View>

          {/* Feedback Input */}
          <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Subject</Text>
                      <TextInput
                        placeholder='Enter subject'
                        placeholderTextColor="gray"
                        style={Colors.inputbox}
                        value={subject}
                        onChangeText={(text)=>{setSubject(text); setFrmError((prev)=>({...prev,subject:false}))}}
                      />
                    </View>
                    {
                      frmError.subject ? <Text style={{color:'red',fontSize:12}}>Subject is required</Text> : null
                    }
          <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Description</Text>
                      <TextInput
                        placeholder='Enter description'
                        placeholderTextColor="gray"
                        style={Colors.inputbox}
                        value={description}
                        onChangeText={(text)=>{setDescription(text); setFrmError((prev)=>({...prev,description:false}))}}
                      />
                    </View>
                    {
                      frmError.description ? <Text style={{color:'red',fontSize:12}}>Description is required</Text> : null
                    }
          <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Attachments</Text>
                      {
                        file ? 
                        <View style={{padding:10,borderColor:'lightgrey',borderWidth:1,borderRadius:5,gap:10}}>
                           <Image
                    source={{ uri: file.uri }}
                     contentFit="fill"
             transition={1000}
                    style={{width: 70, height: 70, borderRadius: 5}}
                  />
                          <Text style={{fontSize:12,color:"grey"}}>{file.fileName}</Text>
                        </View>
                        : 
                      <TouchableOpacity onPress={pickImage} style={styles.attachView}>
                          <Text style={{backgroundColor: "#e29d9d67",paddingHorizontal:5,paddingVertical:2,borderRadius:5,fontSize:12}}>Select attachments</Text>
                      </TouchableOpacity>
                      }
                    </View>
        
          <ThemeBtn btnTitle={"Submit "} onPress={storeTickets} loadingBtn={storingTickets} />
        </View>
      </View>
    </Modal>
  );

  

  return (
    <View style={styles.bgMain}>
        <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>My Tickets</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>
      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>} style={{paddingHorizontal:20,marginTop:20}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Manage Tickets</Text>
    <Entypo name="squared-plus" size={24} color={Colors.red} onPress={()=>setTicektCreateModal(true)}/>
        </View>
      <Text style={styles.subText}>
      You can submit a ticket for any type of query or issue you encounter. Our team will review and address your request promptly.
      </Text>

      {/* <View style={styles.tableHeader}>
        <Text style={[styles.headerText, { flex: 4 }]}>Languages</Text>
        <Text style={[styles.headerText, { flex: 1, textAlign: "center" }]}>
          Action
        </Text>
      </View> */}

      {
        ticketsLoading ?
        <ActivityIndicator size={"small"} color={Colors.red} style={{marginTop:50}}/>
        :
      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{paddingBottom:80,padding:5}}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={()=>goToTicketDetails(item.id)} style={styles.rowCard}>
            <Text style={[styles.courseText, { flex: 4 }]}>{item.subject}</Text>
            <Text style={[styles.descText, { flex: 4 }]}>{item.description}</Text>
            <Text style={[styles.timeText, { flex: 4 }]}>{item.time_ago}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No Tickets available</Text>
        }
      />
      }


      </ScrollView>
      {ticektModal}
    </View>
  )
}

export default myTickets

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
    // height: "60%",
    justifyContent:'center',
  },
  bgMain:{
    backgroundColor:"#fafafd",
    flex:1
  },
  pageName: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.red
  },
  attachView:{
    height:60,
    width:'100%',
    borderRadius:10,
    borderWidth:1,
    borderColor:Colors.inputbox.borderColor,
    justifyContent:'center',
    alignItems:'center'
  },
    pickerWrapper: {
    // width: 200, // Set width for the picker wrapper
    height: 50, // Set height for the wrapper
    padding: 10,
    justifyContent: "center",
    borderWidth: 1, // Apply border
    borderColor: Colors.inputbox.borderColor, // Set border color
    borderRadius: 8, // Optional: round the corners
    overflow: "hidden", // Hide any overflow (especially important for iOS)
    width: "100%",
    marginTop: 5,
    marginBottom: 5,
    // backgroundColor:'red'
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
    // flexDirection: "row",
    // alignItems: "center",
    backgroundColor: "#f4f1ff",
    gap:10,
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
  timeText: {
    fontSize: 11,
    fontWeight: "400",
    color: "grey",
    textAlign:'right'
  },
  descText: {
    fontSize: 12,
    fontWeight: "400",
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
})