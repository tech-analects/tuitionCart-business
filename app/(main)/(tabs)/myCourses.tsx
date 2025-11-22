import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput, Platform, ActivityIndicator, Keyboard, Alert, RefreshControl } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import ThemeBtn from '@/constants/ThemeBtn'
import { Dropdown } from 'react-native-element-dropdown'
import { Checkbox } from 'expo-checkbox';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import apiInstance from '@/app/interceptors'
import AsyncStorage from '@react-native-async-storage/async-storage'
import debounce from "lodash.debounce";
import Toast from 'react-native-toast-message'
import Animated, { FadeInDown } from 'react-native-reanimated'

const myCourses = () => {

    const [courses, setCourses] = useState([]);
    const [coursesLoading, setCoursesLoading] = useState(false);
    const [addCoursesLoading, setAddCoursesLoading] = useState(false);
    const [showListCat, setShowListCat] = useState(false);
     const [suggestionsCat, setSuggestionsCat] = useState([]);
     const [courseFee, setCourseFee] = useState("");
     const [expInYears, setExpInYears] = useState("");
     const [expInMonths, setExpInMonths] = useState("");
     const [courseDuration, setCourseDuration] = useState("");
     const [descTeachingExp, setDescTeachingExp] = useState("");

  // const handleDelete = (id: string) => {
  //   setCourses((prev) => prev.filter((course) => course.id !== id));
  // };

  const [addCourseModalOpen,setAddCourseModalOpen] = useState(false)
   const [isCheckedArr, setCheckedArr] = useState([]);

  const hanleCheckBox = (id) => {
  console.log("this is id", id);
  if(frmError.courseType){
    setFrmError((prev)=>({...prev,courseType:false}));
  }

  const exists = isCheckedArr.findIndex((item) => item === id);

  if (exists !== -1) {
    const updated = isCheckedArr.filter((item) => item !== id);
    setCheckedArr(updated);
  } else {
    setCheckedArr((prev) => [...prev, id]);
  }
};


   useEffect(()=>{
      console.log(isCheckedArr)
   },[isCheckedArr])


   const confirmDelete = () => {
  return new Promise((resolve) => {
    Alert.alert(
      "Alert",
      `Do you really want to delete this Course?`,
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

   const [queryCat, setQueryCat] = useState("");
   const [queryId, setQueryId] = useState("");
   const [courseToDelete, setCourseToDelete] = useState("");
   const [courseToDeleting, setCourseToDeleting] = useState(false);
    const debouncedSearchCat = useRef(debounce((text) => handleSearchCat(text), 500)).current;

     const handleSearchCat = async (text) => {
  setQueryCat(text);

  if (text.length < 3) {
    setSuggestionsCat([]);
    return;
  }

  try {
    const res = await fetch(`https://www.tuitioncart.com/json-category-autocomplete?searchTerm=${text}`);
    const data = await res.json();

    // data is an array of { id, text }
    const list = data.map((item) => ({
      id: item.id,
      title: item.text, // match your dropdown field
    }));

    setSuggestionsCat(list);
    setShowListCat(true);
  } catch (e) {
    console.log("Error fetching locations:", e);
  }
};

  

    const getCourses = async() => {
    try {
      setCoursesLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("my-classes-courses", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      setCourses(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setCoursesLoading(false);
    }
  }

    const storeNewCourse = async() => {
    try {
      if(!queryId){
        setFrmError((prev)=>({...prev,category:true}));
        return;
      }
      if(isCheckedArr.length == 0){
        setFrmError((prev)=>({...prev,courseType:true}));
        return;
      }
      if(!expInYears){
        setFrmError((prev)=>({...prev,expYears:true}));
        return;
      }
      if(!expInMonths){
        setFrmError((prev)=>({...prev,expMonth:true}));
        return;
      }
      if(!courseDuration){
        setFrmError((prev)=>({...prev,courseDur:true}));
        return;
      }
      if(!courseFee){
        setFrmError((prev)=>({...prev,courseFee:true}));
        return;
      }
      if(!descTeachingExp){
        setFrmError((prev)=>({...prev,courseDesc:true}));
        return;
      }
      setAddCoursesLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
        formdata.append("sub_category_id",queryId );
        formdata.append("class_types ",isCheckedArr.join(","));
        formdata.append("course_duration",courseDuration );
        formdata.append("course_fee",courseFee );
        formdata.append("experience_month",expInMonths );
        formdata.append("experience_year",expInYears );
        formdata.append("about_teaching_experience",descTeachingExp );
      console.log(formdata)
      const response = await apiInstance.post("my-classes-courses/store", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response)
      if (response.data.status) {
      // setCourses(response.data.data);
      setAddCourseModalOpen(false);
      getCourses();
      showToast("Course added successfully");
      // Reset form
      setQueryCat("");
      setQueryId("");
      setCheckedArr([]);
      setCourseDuration("");
      setCourseFee("");
      setExpInMonths("");
      setExpInYears("");
      setDescTeachingExp("");
      }else{
        showErrToast(response.data.message || "Failed to add Course. Please try again.");
          setFrmError((prev)=>({...prev,alreadyExist:true}));
      }
      
    } catch (error) {
      console.log(error)
      showErrToast("Failed to add Course. Please try again.");
    }
    finally{
      setAddCoursesLoading(false);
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

  const handleDeleteCourse = async(id: string) => {
    // setLocations((prev) => prev.filter((course) => course.id !== id));
    console.log(id)
    try {
       const isConfirmed = await confirmDelete();
    if (!isConfirmed) return; // user cancelled
    setCourseToDeleting(true)
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
        formdata.append("token", userTok);
        formdata.append("user_course_id", id);
      console.log(formdata)
      const response = await apiInstance.post("my-classes-courses/delete", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response)
      if (response.data.status) {
      let updatedCourses = courses.filter(course => course.id !== id);
      setCourses(updatedCourses);
      showToast("Course deleted successfully");
      }else{
        showErrToast("Failed to delete Course. Please try again.");
      }
    } catch (error) {
      console.log(error)
      showErrToast("Failed to delete Course. Please try again.");
    }
    finally{
      setCourseToDelete(null)
      setCourseToDeleting(false)
    }
  };

  useEffect(()=>{
    getCourses();
  },[]);

  const [frmError, setFrmError] = useState({
    category: false,
    expMonth:false,
    expYears:false,
    courseFee:false,
    courseDur:false,
    courseDesc:false,
    courseType:false,
    alreadyExist:false,
  });

   const AddCourseModal = (
    <Modal
      visible={addCourseModalOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setAddCourseModalOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:20,paddingBottom:10,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
            <Text style={{fontSize:18,color:Colors.red,fontWeight:600}}>Add New Course</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={()=>setAddCourseModalOpen(false)}/>
          </View>

          {/* Feedback Input */}

         <KeyboardAwareScrollView
  contentContainerStyle={{ paddingBottom: 60 }}
  enableOnAndroid={true}
  extraScrollHeight={80}
  keyboardShouldPersistTaps="handled"
  showsVerticalScrollIndicator={false}
  enableAutomaticScroll={true}
  scrollEventThrottle={16}
>

                      <Text style={Colors.inputlable}>Search or Select Courses</Text>
                     
             <View style={{ zIndex: 1000, position: "relative" }}>
         <TextInput
           style={[Colors.inputbox, { zIndex: 1000 }]}
           placeholder={"Enter Category you teach"}
           placeholderTextColor="gray"
           value={queryCat}
           onChangeText={(text) => {
             setQueryCat(text);
             setShowListCat(true);
             debouncedSearchCat(text);
           }}
           />
           {/* {frmError.category && (
             <Text style={Colors.errText}>Select Category.</Text>
           )} */}
       
         {showListCat && suggestionsCat.length > 0 && (
           <View
             style={{
               position: "absolute",
               top: 50,
               left: 0,
               right: 0,
               backgroundColor: "#fff",
               borderWidth: 1,
               borderColor: "#ddd",
               borderRadius: 8,
               maxHeight: 200,
               zIndex: 1002,
               elevation: 5,
             }}
           >
             <FlatList
               data={suggestionsCat}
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
                     setQueryCat(item.title);
                        setQueryId(item.id);
                     setShowListCat(false);
                     setFrmError((prev) => ({ ...prev, category: false }));
                     setFrmError((prev) => ({ ...prev, alreadyExist: false }));
                     Keyboard.dismiss();
                   }}
                 >
                   <Text style={{ color: "#333" }}>{item.title}</Text>
                 </TouchableOpacity>
               )}
             />
           </View>
         )}
                    </View>
                    {
                      frmError.category && (
                        <Text style={Colors.errText}>Select Category.</Text>
                      )
                    }
                    <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>How would you like to conduct your classes ? </Text>
                      <View style={styles.section}>
        <Checkbox
          style={styles.checkbox}
        value={isCheckedArr.includes(10)}
          onValueChange={()=>hanleCheckBox(10)}
          color={Colors.red}
        />
        <Text style={styles.paragraph}>Online using Skype, Zoom, Google Meet etc</Text>
      </View>
                      <View style={styles.section}>
        <Checkbox
          style={styles.checkbox}
          value={isCheckedArr.includes(20)}
          onValueChange={()=>hanleCheckBox(20)}
          color={Colors.red}
        />
        <Text style={styles.paragraph}>Offline at my places</Text>
      </View>
                      <View style={styles.section}>
        <Checkbox
          style={styles.checkbox}
        value={isCheckedArr.includes(30)}
         onValueChange={()=>hanleCheckBox(30)}
          color={Colors.red}
        />
        <Text style={styles.paragraph}>At the student's home</Text>
      </View>
      {
        frmError.courseType && (
          <Text style={Colors.errText}>Select at least one course type.</Text>
        )
      }
                    </View>
                    <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>How many year of experiences do you for this course ? </Text>
                      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                        <TextInput placeholder='Years' style={[Colors.inputbox,{width:"45%"}]} placeholderTextColor={"gray"} value={expInYears} onChangeText={(text)=>{setExpInYears(text);  setFrmError((prev)=>({...prev,expYears:false}));}}/>
                        <TextInput placeholder='Months' style={[Colors.inputbox,{width:"45%"}]} placeholderTextColor={"gray"} value={expInMonths} onChangeText={(text)=>{setExpInMonths(text);  setFrmError((prev)=>({...prev,expMonth:false}));}}/>
                      </View>
                    </View>
                     {
                      frmError.expYears && (
                        <Text style={Colors.errText}>Enter Experience in Years.</Text>
                      )
                    }
                     {
                      frmError.expMonth && (
                        <Text style={Colors.errText}>Enter Experience in Months.</Text>
                      )
                    }
                    <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Total duration of course in months ? </Text>
                      <TextInput placeholder='Duration in months' placeholderTextColor={"gray"} keyboardType='number-pad' style={Colors.inputbox} value={courseDuration} onChangeText={(text)=>{setCourseDuration(text);  setFrmError((prev)=>({...prev,courseDur:false}));}}/>
                    </View>
                     {
                      frmError.courseDur && (
                        <Text style={Colors.errText}>Enter Course Duration.</Text>
                      )
                    }
                    <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Total fee of course in rupees ? </Text>
                      <TextInput placeholder='Total Fees ' keyboardType='number-pad' style={Colors.inputbox} placeholderTextColor={"gray"} value={courseFee} onChangeText={(text)=>{setCourseFee(text);  setFrmError((prev)=>({...prev,courseFee:false}));}}/>
                    </View>
                     {
                      frmError.courseFee && (
                        <Text style={Colors.errText}>Enter Course Fee.</Text>
                      )
                    }
                    <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Describe your teaching experience in detail ? </Text>
                      <TextInput placeholder='Describe your teaching' style={Colors.inputbox} placeholderTextColor={"gray"} value={descTeachingExp} onChangeText={(text)=>{setDescTeachingExp(text);  setFrmError((prev)=>({...prev,courseDesc:false}));}}/>
                    </View>
                     {
                      frmError.courseDesc && (
                        <Text style={Colors.errText}>Enter Your teaching experience.</Text>
                      )
                    }
                     {
                      frmError.alreadyExist && (
                        <Text style={Colors.errText}>Course Already Exists.</Text>
                      )
                    }
          <ThemeBtn btnTitle={"Submit "} onPress={storeNewCourse} loadingBtn={addCoursesLoading}/>
</KeyboardAwareScrollView>
          
        </View>
      </View>
    </Modal>
  );

  const [refreshing,setRefreshing] = useState(false)

  const onRefresh=async()=>{
    setRefreshing(true);
    await getCourses();
    setRefreshing(false);

  }

  return (
    <SafeAreaView style={styles.bgMain}>
      <View style={{paddingHorizontal:20}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Manage Courses</Text>
    {
          courses.length >= 150 ? null :
    <Entypo name="squared-plus" size={24} color={Colors.red} onPress={()=>setAddCourseModalOpen(true)} />
        }
        </View>
      <Text style={styles.subText}>
        Please specify all courses/classes that you provide (up to 150)
      </Text>

      <View style={styles.tableHeader}>
        <Text style={[styles.headerText, { flex: 4 }]}>Course</Text>
        <Text style={[styles.headerText, { flex: 2 }]}>Fee (In INR)</Text>
        <Text style={[styles.headerText, { flex: 1, textAlign: "center" }]}>
          Action
        </Text>
      </View>

{
  coursesLoading ? (
    <ActivityIndicator size="small" color={Colors.red} style={{marginTop:20}} />
  ) : 
      <Animated.FlatList
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>}
      entering={FadeInDown.duration(500)} 
        data={courses}
        style={{marginBottom:100}}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{paddingHorizontal:5}}
        renderItem={({ item }) => (
          <View style={styles.rowCard}>
            <Text style={[styles.courseText, { flex: 4 }]}>{item.sub_category_name}</Text>
            <Text style={[styles.feeText, { flex: 2,textAlign:"center" }]}>{item.course_fee}</Text>
            {
              !courseToDelete === item.id ? (
                <ActivityIndicator size="small" color={Colors.red} style={{flex:1,alignItems:"center"}} />
              ) :
            <TouchableOpacity
              style={[styles.actionBtn, { flex: 1 }]}
              onPress={() => {handleDeleteCourse(item.id);setCourseToDelete(item.id)}}
            >
              <Ionicons name="trash-outline" size={20} color="#d62828" />
            </TouchableOpacity>
            }
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No courses available</Text>
        }
      />
}
      </View>
      {AddCourseModal}
    </SafeAreaView>
  )
}

export default myCourses

const styles=StyleSheet.create({
  bgMain:{
    backgroundColor:"#fafafd",
    flex:1,
    paddingTop:Platform.OS == "ios" ? -30 :0,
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
    height: "70%",
    justifyContent:'center',
  },
   section: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paragraph: {
    fontSize: 13,
  },
  checkbox: {
    marginVertical: 8,
    marginHorizontal:4
  },
})