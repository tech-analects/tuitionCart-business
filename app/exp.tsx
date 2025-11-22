import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput, ActivityIndicator, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import { useNavigation } from '@react-navigation/native'
import { Dropdown } from 'react-native-element-dropdown'
import ThemeBtn from '@/constants/ThemeBtn'
import { RadioButton } from 'react-native-paper'
import Toast from 'react-native-toast-message'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'

const myExp = () => {

    const [exp, setExp] = useState([]);
    const [degrees, setDegrees] = useState([]);

  
  const [experienceLoading, setExperienceLoading] = useState(false);
  const [addExpLoading, setAddExpLoading] = useState(false);
  const [expToDelete, setExpToDelete] = useState(null);
   const [educationModal, setEducationModal] = useState(false);
   const [experienceDeleting, setExperienceDeleting] = useState(false);
   const [statusDegree, setStatusDegree] = useState('');
  const [education, setEducation] = useState("");
  const [degreeName, setDegreeName] = useState('');
  const [clgName, setClgName] = useState('');
  const [completionYear, setCompletionYear] = useState('');

  const getExperience = async () => {
    try {
      setExperienceLoading(true);
      let formdata = new FormData();
      const userTok = await AsyncStorage.getItem("logged_in_user_token");
      formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("user/qualification-and-experience", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response.data,response.data.status)
      if (response.data.status) {
        setExp(response.data.data);
      }

    } catch (error) {
      console.log(error)
    }
    finally {
      setExperienceLoading(false);
    }
  }
  const getDegrees = async () => {
    try {
      let formdata = new FormData();
      const userTok = await AsyncStorage.getItem("logged_in_user_token");
      formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("user/fetch-degrees", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
        // console.log(response.data,response.data.status)
        // setExp(response.data.data);
        let dataToHandle = response.data.data
        let dataOfDegrees = Object.keys(dataToHandle).map((d)=>({
          label:d,
          value:d
        }))
        console.log(dataOfDegrees)
        setDegrees(dataOfDegrees)

      }

    } catch (error) {
      console.log(error)
    }
  }

  const confirmDelete = () => {
  return new Promise((resolve) => {
    Alert.alert(
      "Alert",
      "Do you really want to delete this Experience?",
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

  const deleteExp = async (id) => {
    try {
       const isConfirmed = await confirmDelete();
    if (!isConfirmed) return; // user cancelled
      setExperienceDeleting(true);
      let formdata = new FormData();
      const userTok = await AsyncStorage.getItem("logged_in_user_token");
        const userId = await AsyncStorage.getItem("logged_in_user_id");
      formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post(`user/delete-qualification-and-experience/${id}`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
        console.log(response)
        getExperience();
        showToast("Experience deleted successfully");
      }

    } catch (error) {
      console.log(error)
      showErrToast("Failed to delete Experience. Please try again.");
    }
    finally {
      // setExperienceLoading(false);
      setExperienceDeleting(false);
    }
  }

  const [frmError, setFrmError] = useState({
    edu: false,
    degreeName: false,
    clgName: false,
    statusDegree: false,
    completionYear: false,
    alreadyExist: false,
  });

    const storeExp = async() => {
    try {
      if(!education){
        setFrmError((prev)=>({...prev,edu:true}));
        return;
      }
      if(!degreeName){
        setFrmError((prev)=>({...prev,degreeName:true}));
        return;
      }
      if(!clgName){
        setFrmError((prev)=>({...prev,clgName:true}));
        return;
      }
      if(!statusDegree){
        setFrmError((prev)=>({...prev,statusDegree:true}));
        return;
      }
      if(statusDegree == "yes"){
        if(!completionYear){
          setFrmError((prev)=>({...prev,completionYear:true}));
          return;
        }
      }
      
      setAddExpLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
        formdata.append("token", userTok);
        formdata.append("user_id", userId);
        formdata.append("education_type", education);
        formdata.append("degree_certification_name", degreeName);
        formdata.append("college_institute_name", clgName);
        formdata.append("degree_status", statusDegree);
        formdata.append("year_of_completion", completionYear ? completionYear : '');
      console.log(formdata)
      const response = await apiInstance.post("user/store-qualification-and-experience", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response)
      if (response.data.status) {
      // setLanguages(response.data.data);
      setEducationModal(false);
      setDegreeName('');
      setEducation('');
      setStatusDegree('')
      setCompletionYear('')
      setClgName('')
      showToast("Experience added successfully");
      getExperience();
      }else{
        showErrToast(response.data.message || "Failed to add Exprience. Please try again.");
          setFrmError((prev)=>({...prev,alreadyExist:true}));
      }

    } catch (error) {
      console.log(error)
      showErrToast("Failed to add Course. Please try again.");
    }
    finally{
      setAddExpLoading(false);
    }
  }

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


  useEffect(() => {
    getExperience();
    getDegrees();
  }, []);

  

  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };

  

    const EduType = [
        {
            label:'Degree',value:"Degree"
        },
        {
            label:'Certification',value:"Certification"
        },
    ]

     const currentYear = new Date().getFullYear();
  const years = [];

  for (let year = currentYear; year >= 1985; year--) {
    let obj = { label: year.toString(), value: year };
    years.push(obj);
  }

  

   const expModal = (
    <Modal
      visible={educationModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setEducationModal(false)}
    >
       <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:10,paddingBottom:10,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
            <Text style={{fontSize:18,color:"#000",fontWeight:600}}>Add New Education</Text>
            <Entypo name="cross" size={24} color={Colors.bg} onPress={()=>setEducationModal(false)}/>
          </View>

          {/* Feedback Input */}
         
          <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Type</Text>
                       <View style={styles.pickerWrapper}>
        <Dropdown
          containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
          inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
          containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
          inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
          // style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
          // placeholderStyle={styles.placeholderStyle}
          // selectedTextStyle={styles.selectedTextStyle}
          // inputSearchStyle={styles.inputSearchStyle}
          // iconStyle={styles.iconStyle}
          placeholder="Select Education"
          data={EduType}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          // placeholder={!isFocus ? "Select item" : "..."}
          searchPlaceholder="Search..."
          placeholderStyle={{ color: "grey" }}
          value={education}
          // onFocus={() => setIsFocus(true)}
          // onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            // setSelectedCompany(item.value);
            console.log(item.value)
            setEducation(item.value);
            setFrmError((prev)=>({...prev,edu:false}));
            // setIsFrmError(false);
            // setFrmError((prevState) => ({ ...prevState, company: false }));
          }}
        />
      </View>
        {
          frmError.edu && <Text style={Colors.errText}>Please select education type</Text>
        }
                    </View>
          <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Degree Name</Text>
                       <View style={styles.pickerWrapper}>
        <Dropdown
          containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
          inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
          containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
          inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
          // style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
          // placeholderStyle={styles.placeholderStyle}
          // selectedTextStyle={styles.selectedTextStyle}
          // inputSearchStyle={styles.inputSearchStyle}
          // iconStyle={styles.iconStyle}
          placeholder="Select Degree"
          data={degrees}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          // placeholder={!isFocus ? "Select item" : "..."}
          searchPlaceholder="Search..."
          placeholderStyle={{ color: "grey" }}
          value={degreeName}
          // onFocus={() => setIsFocus(true)}
          // onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            // setSelectedCompany(item.value);
            console.log(item.value)
            setDegreeName(item.value);
            setFrmError((prev)=>({...prev,degreeName:false,alreadyExist:false}));
            // setIsFrmError(false);
            // setFrmError((prevState) => ({ ...prevState, company: false }));
          }}
        />
      </View>
      {
          frmError.degreeName && <Text style={Colors.errText}>Please select degree name</Text>
      }
                    </View>
                     <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>College or University</Text>
                      <TextInput
                        placeholder='Enter College or University'
                        placeholderTextColor="gray"
                        style={Colors.inputbox}
                        value={clgName}
                        onChangeText={(text) => {setClgName(text);setFrmError((prev)=>({...prev,clgName:false}));}}
                      />
                      {
          frmError.clgName && <Text style={Colors.errText}>Please enter college or university name</Text>
                      }
                    </View>
                    <View style={styles.genderField}>
            <Text style={Colors.inputlable}>Degree Status</Text>
            <View style={styles.genderOptions}>
              
              <TouchableOpacity style={styles.radioOption}  
                   onPress={() => {setStatusDegree("yes");setFrmError((prev)=>({...prev,statusDegree:false}))}}>
                <RadioButton
                  value="male"
                  status={statusDegree == "yes" ? "checked" : "unchecked"}
                  // onPress={() => setStatusDegree("0")}
                   onPress={() => {setStatusDegree("yes");setFrmError((prev)=>({...prev,statusDegree:false}))}}
                  color={Colors.red}
                  uncheckedColor={Colors.red}
                  mode={Platform.OS === 'ios' ? 'android' : 'android'}
                  
                />
                <Text style={Colors.inputlable}>
                  Completed
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.radioOption}  onPress={() => {setStatusDegree("no");setFrmError((prev)=>({...prev,statusDegree:false}));}}>
                {/* {
                  (statusDegree == "10" && Platform.OS == "ios" )
                  ?
                  <RadioButton
                    value="female"
                    status={statusDegree == "10" ? "checked" : "unchecked"}
                    onPress={() => setStatusDegree("10")}
                   color={Colors.red}
                    uncheckedColor={Colors.red}
                  />
                  :
                  <Entypo name="circle" size={20} color={Colors.red} style={{marginVertical:10}} />
                } */}
                <RadioButton
                  value="female"
                  status={statusDegree == "no" ? "checked" : "unchecked"}
                  // onPress={() => setStatusDegree("10")}
                   onPress={() => {setStatusDegree("no");setFrmError((prev)=>({...prev,statusDegree:false}))}}
                 color={Colors.red}
                  uncheckedColor={Colors.red}
                />
                <Text
                  style={Colors.inputlable}
                >
                  Attending
                </Text>
              </TouchableOpacity>
            </View>
            {
              frmError.statusDegree && <Text style={Colors.errText}>Please select degree status</Text>
            }
            {
              statusDegree == "yes" &&

              <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Year of Completion</Text>
                       <View style={styles.pickerWrapper}>
        <Dropdown
          containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
          inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
          containerStyle={{ backgroundColor: "#f8fafc", borderRadius: 20 }}
          inputSearchStyle={{ marginTop: 5, borderRadius: 15 }}
          // style={[styles.dropdown, isFocus && { borderColor: "blue" }]}
          // placeholderStyle={styles.placeholderStyle}
          // selectedTextStyle={styles.selectedTextStyle}
          // inputSearchStyle={styles.inputSearchStyle}
          // iconStyle={styles.iconStyle}
          placeholder="Select Year"
          data={years}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          // placeholder={!isFocus ? "Select item" : "..."}
          searchPlaceholder="Search..."
          placeholderStyle={{ color: "grey" }}
          value={completionYear}
          // onFocus={() => setIsFocus(true)}
          // onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            // setSelectedCompany(item.value);
            console.log(item.value)
            setCompletionYear(item.value);
            setFrmError((prev)=>({...prev,completionYear:false}));
            // setIsFrmError(false);
            // setFrmError((prevState) => ({ ...prevState, company: false }));
          }}
        />
      </View>
        {
          frmError.completionYear && <Text style={Colors.errText}>Please select year of completion</Text>
        }
                    </View>
            }
            {
              frmError.alreadyExist && <Text style={Colors.errText}>Experience already exists!</Text>
            }
          </View>
          <ThemeBtn btnTitle={"Submit "} onPress={storeExp} loadingBtn={addExpLoading} />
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
        <Text style={styles.pageName}>Experience and Qualification</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>
      <View style={{margin:20}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Manage Qualification & Experience</Text>
    <Entypo name="squared-plus" size={24} color={Colors.red} onPress={()=>setEducationModal(true)}/>
        </View>
      <Text style={styles.subText}>
      Update your qualifications and experience details.
      </Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.headerText, { flex: 4 }]}>Qualification</Text>
        <Text style={[styles.headerText, { flex: 1, textAlign: "center" }]}>
          Action
        </Text>
      </View>

      {
        experienceLoading
        ?
        <ActivityIndicator size="small" color={Colors.red} style={{marginTop:20}} />
        :
        <FlatList
          data={exp}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{padding:5}}
          renderItem={({ item }) => (
            <View style={styles.rowCard}>
              <View style={{flex:4}}>
              <Text style={styles.courseText}>{item.degree_certification_name}</Text>
              <Text style={styles.courseText2}>{item.year_of_completion !== "0" ?  `From ${item.college_institute_name} in ${item.year_of_completion}` : `Attending from ${item.college_institute_name}`}</Text>
              </View>
              {
                expToDelete == item.id && experienceDeleting
                ?
                <ActivityIndicator size="small" color={Colors.red} style={{flex:1,alignItems:'center',justifyContent:'center'}} />
                :
              <TouchableOpacity
                style={[styles.actionBtn, { flex: 1 }]}
                onPress={() => {deleteExp(item.id), setExpToDelete(item.id)}}
              >
                <Ionicons name="trash-outline" size={20} color="#d62828" />
              </TouchableOpacity>
              }
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No Exprience available</Text>
          }
        />
        
      }

      </View>
      {expModal}
    </View>
  )
}

export default myExp

const styles=StyleSheet.create({
  bgMain:{
    backgroundColor:"#fafafd",
    flex:1
  },
   genderField: {
    marginBottom: 20,
  },
  genderOptions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  radioOption: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginRight: 20,
    width: '45%',
    justifyContent: 'flex-start',
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#EDF1F3",
    borderRadius: 5,
  },
  pageName: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.red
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
    fontSize: 15,
    fontWeight: "500",
    color: "#001D34",
  },
  courseText2: {
    fontSize: 13,
    marginTop:3,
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
})