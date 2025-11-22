import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput, Pressable, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign, Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { Colors } from '@/constants/Colors'
import ThemeBtn from '@/constants/ThemeBtn'
import { Dropdown } from 'react-native-element-dropdown'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'
import Toast from 'react-native-toast-message'
import call from "react-native-phone-call";

const enquiryDetails = () => {

  const router = useRouter();

  let local = useLocalSearchParams();
  let {id} = local;
  console.log(id)

  const reportReasons = [
  { label: "Incorrect Details", value: "1" },
  { label: "Location Wrong/Mismatch", value: "2" },
  { label: "Student Not Interest", value: "3" },
  { label: "Wrong Course", value: "4" },
];


  const goBack = () => {
    if (router.canGoBack()) {
      router.back(); // ✅ navigate back
    } else {
      console.log("No previous screen to go back to");
    }
  };


  const [reportLeadModal, setReportLeadModal] = useState(false)
  const [reporting, setReporting] = useState(false)
  const [pullingLead, setPullingLead] = useState(false)
  const [enquiryDetails, setEnquiryDetails] = useState()
  const [enquiriesLoading, setEnquiriesLoading] = useState(false)
  const [pullLeadModalOpen, setPullLeadModalOpen] = useState(false)

  const [message,setMessage] = useState("")
  const [issue,setIssue] = useState("")
  const [err,setErr] = useState("")

  const showToast = (msg) => {
        Toast.show({
          type: "success",
          text2: "Success",
          text1: msg,
          position: "top",
        });
      };
    
      const showErrToast = (msg) => {
        Toast.show({
          type: "error",
          text2: "Error",
          text1: msg,
          position: "top",
        });
      };

    const getEnquiresDetails = async() => {
    try {
      setEnquiriesLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post(`view-leads/${id}`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response.data.data)
      setEnquiryDetails(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setEnquiriesLoading(false);
    }
  }

    const reportLead = async() => {
    try {
      if(!issue){
        setErr("You need to select the Reason ")
      }
      setReporting(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
        formdata.append("token", userTok);
        formdata.append("report_reason_id", issue);
        formdata.append("comment", message);
      console.log(formdata)
      const response = await apiInstance.post(`lead-report/${id}`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response.data)
      showToast(response.data.message || "Lead reported successfully.")
      setReportLeadModal(false);
      setIssue('')
      setMessage("")
    }
    
  } catch (error) {
    console.log(error)
    showToast(response.data.message || "Lead was not reported successfully.")
    }
    finally{
      setReporting(false);
    }
  }

    const pullLead = async() => {
    try {
      setPullingLead(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
        formdata.append("token", userTok);
        formdata.append("user_id", userId);
        formdata.append("lead_id", id);
      console.log(formdata)
      const response = await apiInstance.post(`pull-lead`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response.data)
      if (response.data.code == "200") {
      getEnquiresDetails();
      setPullLeadModalOpen(false);
      showToast(response.data.message || "Lead pulled successfully")
    }
    
  } catch (error) {
    console.log(error)
    showErrToast(response.data.message || "Lead was not pulled successfully")
    }
    finally{
      setPullingLead(false);
    }
  }

  useEffect(()=>{
    getEnquiresDetails();
  },[])


  const reprotLeadModal = (
    <Modal
      visible={reportLeadModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setReportLeadModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: "lightgray" }}>
            <Text style={{ fontSize: 18, color: Colors.red, fontWeight: 600 }}>Incorrect Lead? Report Here</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={() => setReportLeadModal(false)} />
          </View>

          {/* Feedback Input */}

          <ScrollView>
            <Text style={Colors.inputlable}>
              If you find any incorrect details in this lead, please report it here. Our team will investigate the issue promptly.
            </Text>
            <View style={Colors.feild}>
              <Text style={Colors.inputlable}>Choose the reason</Text>
              <View style={styles.pickerWrapper}>
                <Dropdown
                  containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
                  inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
                  containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
                  inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
                  placeholder="Choose the reason"
                  data={reportReasons}
                  search={false}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  // placeholder={!isFocus ? "Select item" : "..."}
                  searchPlaceholder="Search..."
                  placeholderStyle={{ color: "grey" }}
                  value={issue}
                  onChange={(item) => {
                    console.log(item.value)
                    setIssue(item.value)
                    setErr('')
                  }}
                />
              </View>
            </View>
            <View style={Colors.feild}>
              <Text style={Colors.inputlable}>Comment</Text>
              <TextInput placeholder='Enter comment' style={Colors.inputbox} onChange={setMessage} value={message}/>

            </View>
            {
              err && <Text style={Colors.errText}>{err}</Text>
            }

            <ThemeBtn btnTitle={"Report"} onPress={reportLead} loadingBtn={reporting}/>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  const pullLeadModal = (
    <Modal
      visible={pullLeadModalOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setPullLeadModalOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>


          {/* Feedback Input */}

          <View>
            <Text style={[Colors.mainTitle, { fontSize: 18, textAlign: 'center' }]}>Are you sure you want to pull this lead ?</Text>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between',marginTop:30,gap:10 }}>
              <Pressable onPress={() => setPullLeadModalOpen(false)} style={{ width:'50%',paddingVertical:10,justifyContent:'center',borderColor: "gray", borderWidth: Colors.themeBtn.borderWidth, borderRadius: Colors.themeBtn.borderRadius, padding: 5 }}>
                <Text style={[Colors.themeBtnTxt, { color: "gray",textAlign:'center' }]}>Cancel</Text>
              </Pressable>
              <Pressable onPress={pullLead} style={{ width:'50%',paddingVertical:10,justifyContent:'center',borderColor: Colors.themeBtn.borderColor, borderWidth: Colors.themeBtn.borderWidth, borderRadius: Colors.themeBtn.borderRadius, padding: 5 }}>
                {
                  pullingLead
                  ?
                  <ActivityIndicator size={'small'} color={Colors.red}/>
                  :
                <Text style={[Colors.themeBtnTxt,{textAlign:'center'}]}>Yes, Pull the Lead</Text>
                }
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );

  const makePhoneCall = (phoneNumber) => {
    if (!phoneNumber) {
      console.warn("Phone number is required");
      return;
    }

    const args = {
      number: phoneNumber,
      prompt: false, // Set false to skip dialer prompt (Android only)
    };

    call(args).catch((error) => {
      console.error("Failed to make call:", error);
    });
  };


  return (
    <View style={styles.bgMain}>
      <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Enquiry Details</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications}/> */}
        </View>
      </View>
      {
        enquiriesLoading
        ?
        <ActivityIndicator color={Colors.red} style={{marginTop:50}} size={"small"}/>
        :
      <View style={{ padding: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: "center" }}>
          <Text style={styles.headerTitle}>Enquiry Details</Text>
          {
            enquiryDetails?.is_pulled &&
          <Pressable onPress={() => setReportLeadModal(true)} style={{ borderColor: Colors.themeBtn.borderColor, borderWidth: Colors.themeBtn.borderWidth, borderRadius: Colors.themeBtn.borderRadius, padding: 5 }}>
            <Text style={Colors.themeBtnTxt}>Report</Text>
          </Pressable>
          }
        </View>
        <Text style={styles.subText}>
          You can see the enquiry full details here.
        </Text>

        <View style={styles.leadView}>
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
            <View style={styles.labelView}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.label}>:</Text>
            </View>  
            <Text style={{justifyContent:"flex-end",alignItems:"flex-end"}}>{enquiryDetails?.name || "NA"}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.label}>:</Text>
              </View>  
            <Text>{enquiryDetails?.email || "NA"}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>phone</Text>
            <Text style={styles.label}>:</Text>
              </View>  
            <Text>{enquiryDetails?.phone || "NA"}</Text>
          </View>
         
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>Looking for</Text>
            <Text style={styles.label}>:</Text>
              </View>  
            <Text style={{width:'80%'}} numberOfLines={2}>{enquiryDetails?.looking_for || "NA"}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.label}>:</Text>
              </View>  
            <Text>{enquiryDetails?.location || "NA"}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>Class Type</Text>
            <Text style={styles.label}>:</Text>
              </View>  
            <Text>{enquiryDetails?.class_type || "NA"}</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>Lead Cost</Text>
            <Text style={styles.label}>:</Text>
              </View>  
              {
                enquiryDetails?.lead_cost == "0"
                ?
                <Text style={styles.freeText}>Free</Text>
                :
                <Text>{enquiryDetails?.lead_cost || "NA"} Credits</Text>
              }
          </View>
          {
            enquiryDetails?.is_pulled
            &&
          <View style={{ flexDirection: 'row', gap: 5, marginVertical: 10,alignItems:'baseline' }}>
              <View style={styles.labelView}>
            <Text style={styles.label}>Pulled At</Text>
            <Text style={styles.label}>:</Text>
              </View>  
            <Text>{enquiryDetails?.pulled_at?.split(" ")[0] || "NA"}</Text>
          </View>
          }
        </View>


      </View>
      }

      <View style={{ position: 'absolute', bottom: 20, right: 0, width: '100%', padding: 20 }}>
        {
          enquiryDetails?.is_pulled 
          ?
          <ThemeBtn onPress={()=>makePhoneCall(enquiryDetails?.phone)}>
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    <Ionicons name="call" size={20} color={Colors.red} style={{ marginRight: 8 }} />
    <Text style={{ color: Colors.red, fontWeight: "bold" }}>Call</Text>
  </View>
</ThemeBtn>
          :
          <ThemeBtn btnTitle='Pull Lead' onPress={() => setPullLeadModalOpen(true)} />
        }
      </View>
      {reprotLeadModal}
      {pullLeadModal}
    </View>
  )
}

export default enquiryDetails

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  freeText:{
    backgroundColor:'#28BAF9',
    borderRadius:5,
    paddingHorizontal:5,
    paddingVertical:2,
    fontSize:12,
    color:"#fff"
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 30,
    width: "90%",
    // height: "60%",
    justifyContent: 'center',
  },
  leadView: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: "#e2e2e2",
  },
  bgMain: {
    backgroundColor: "#fafafd",
    flex: 1
  },
  container: {
    flex: 1,
    backgroundColor: "#f9f9ff",
    padding: 16,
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
    paddingHorizontal: 20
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
    color: Colors.red
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#001D34",
  },

  label: {
    fontSize: 16,
    fontWeight: 600,
    color: 'black',
  },
  labelView:{
    width: "30%",
  flexDirection:'row',
  justifyContent:'space-between',
  alignItems:'center'
  }
})