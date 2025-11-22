
import { Colors } from "@/constants/Colors";
import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome6,
  Fontisto,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { use, useContext, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { RadioButton } from "react-native-paper"; // Importing the RadioButton from react-native-paper
// import { UserContext } from "./UserContext";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import apiInstance from "./interceptors";
import { useRouter } from "expo-router";
import { Image } from 'expo-image';
import ThemeBtn from "@/constants/ThemeBtn";
import { Dropdown } from "react-native-element-dropdown";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import apiInstance from "./interceptors";
import debounce from "lodash.debounce";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { UserContext } from "./UserContext";

function PersonalInfo() {
  const navigation = useNavigation();

  const genderArr = [
    {
      label: 'Male', value: "10"
    },
    {
      label: 'Female', value: "20"
    },
    {
      label: 'Other', value: "30"
    }
  ]

  const { loggedInUserType,setLoggedInUserName } = useContext(UserContext);
  console.log(loggedInUserType)
  // State for gender selection
  const [firstName, setFirstName] = useState("");
  const [userType, setUserType] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [tagline, setTagline] = useState("");
  const [website, setWebsite] = useState("");
  const [gender, setGender] = useState(null);
  const [expInYears, setExpInYears] = useState("");
  const [expInMonths, setExpInMonths] = useState("");
  const [summary, setSummary] = useState("");
  const [dob, setDob] = useState(new Date());

   const [query, setQuery] = useState("");
   const [queryId, setQueryId] = useState("");
       const [suggestions, setSuggestions] = useState([]);
    const [showList, setShowList] = useState(false);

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

  const [showDate, setShowDate] = useState(false);

  // console.log(typeof loggedInUserGender, loggedInUserdob)


  const goBack = () => {
    navigation.goBack();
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

  const inputRef = useRef();

  const [loading, setLoading] = useState(false)
  const [updatingAccount, setUpdatingAccount] = useState(false)
  
    const today = new Date();
  const fifteenYearsAgo = new Date(
    today.getFullYear() - 15,
    today.getMonth(),
    today.getDate()
  )?.toISOString().split("T")[0];
  console.log("fifteenYearsAgo",fifteenYearsAgo)


  const getPersonalInfo = async () => {
    try {
      setLoading(true);
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const type = await AsyncStorage.getItem("logged_in_user_type");
      setUserType(type);
      formData.append("token", token);

      console.log(formData, dob);
      const response = await apiInstance.post(`user/fetch-personal-profile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("response of data", response.data);
      if (response.data.status) {
        setFirstName(response.data.data.first_name || "");
        setLastName(response.data.data.last_name || "");
        setEmail(response.data.data.email || "");
        setGender(response.data.data.gender || null);
        setTagline(response.data.data.tagline || "");
        setWebsite(response.data.data.website_url || "");
        if (response.data.data.date_of_birth) {
          setDob(new Date(response.data.data.date_of_birth));
        }
        setTagline(response.data.data.profile_tagline || "")
        setSummary(response.data.data.profile_summary || "")
        setExpInMonths(response.data.data.experience_month || "")
        setExpInYears(response.data.data.experience_year || "")
        setQuery(response.data.data.user_location || "")
        // logout();
        // setLoggedInUserName(name)
        // setLoggedInUserDob(dateToPass)
        // setLoggedInUserGender(gender)
        // await AsyncStorage.setItem("logged_in_user_name", name);
        // await AsyncStorage.setItem("logged_in_user_gender", gender);
        // await AsyncStorage.setItem("logged_in_user_dob", dateToPass);
        // if(response.data.profile_url){
        //   await AsyncStorage.setItem("logged_in_user_img", response.data.profile_url);
        //   setLoggedInUserImg(response.data.profile_url)
        // }
        // goBack();
        // showToast("Profile updated successfully!")
      }


    } catch (error) {
      console.log("this is err deactivating", error);
      // showErrToast("Unable to update profile!")
    } finally {
      setLoading(false);
    }
  };

  const [frmError, setFrmError] = useState({
    firstName: false,
    lastName: false,
    email: false,
    dob: false,
    dob15: false,
    gender: false,
    tagline: false,
    pinCode:false,
    summary:false,
      website: false,
    expYears: false,
    expMonth: false,
  });


  const updateAccount = async () => {
    try {
      console.log(loggedInUserType,userType)
      if(!firstName){
        setFrmError((prev)=>({...prev,firstName:true}));
        return;
      }
      if(!lastName){
        setFrmError((prev)=>({...prev,lastName:true}));
        return;
      }
      if(!email){
        setFrmError((prev)=>({...prev,email:true}));
        return;
      }
      if(loggedInUserType == "20" && !tagline ){
        setFrmError((prev)=>({...prev,tagline:true}));
        return;
      }
      if(loggedInUserType == "20" && !website ){
        setFrmError((prev)=>({...prev,website:true}));
        return;
      }
      if(!dob){
        setFrmError((prev)=>({...prev,dob:true}));
        return;
      }
      let dateToPass = dob.toISOString().split("T")[0];
      if(dateToPass > fifteenYearsAgo){
        setFrmError((prev)=>({...prev,dob15:true}));
        return;
      }
      if(!gender || gender == "0"){
        setFrmError((prev)=>({...prev,gender:true}));
        return;
      }
      if(loggedInUserType == "20" && !expInYears ){
        setFrmError((prev)=>({...prev,expYears:true}));
        return;
      }
      if(loggedInUserType == "20" && !expInMonths ){
        setFrmError((prev)=>({...prev,expMonth:true}));
        return;
      }
      if(loggedInUserType == "20" && !(queryId || query)){
        setFrmError((prev)=>({...prev,pinCode:true}));
        return;
      }
      if(loggedInUserType == "20" && !summary){
        setFrmError((prev)=>({...prev,summary:true}));
        return;
      }
      setUpdatingAccount(true);
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("email", email);
      formData.append("gender", gender);
      formData.append("date_of_birth", dateToPass)
      formData.append("profile_tagline", tagline);
      formData.append("website_url", website);
        formData.append("profile_summary", summary)
        formData.append("experience_year", expInYears);
        formData.append("experience_month", expInMonths);
        formData.append("location_id", queryId);

      console.log(formData, dob);
      const response = await apiInstance.post(`user/update-personal-profile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("response of data", response.data);
      if (response.data.status) {
        setLoggedInUserName(response.data.user_name)
        showToast("Profile updated successfully!")
        goBack();
      }


    } catch (error) {
      console.log("this is err deactivating", error);
      showErrToast("Unable to update profile!")
    } finally {
      setUpdatingAccount(false);
    }
  };

  const router = useRouter();

  const goToNotifications = () => {
    router.push("/notifications")
  }

  useEffect(() => {
    getPersonalInfo();
  }, []);


      // const currentYear = new Date().getFullYear();
  const expInYearsData = [];

  for (let year = 1; year <= 40; year++) {
    let obj = { label: `${year.toString()} years`, value: year.toString() };
    expInYearsData.push(obj);
  }

  const expInMonthsData = [];

  for (let month = 1; month <= 11; month++) {
    let obj = { label: `${month.toString()} Month`, value: month.toString() };
    expInMonthsData.push(obj);
  }



  return (
    <View style={styles.bgMain}>
      <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Personal Information</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>
      {/* <ScrollView style={styles.form}> */}

      {
        loading ? <ActivityIndicator size="small" color={Colors.red} style={{ marginTop: 20 }} /> :
          // <ScrollView style={{ flex: 1, padding: 20 }} contentContainerStyle={{ paddingBottom: 60 }}>
             <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "height" : "height"}
            keyboardVerticalOffset={0}
          >
          <KeyboardAwareScrollView
          contentContainerStyle={{ paddingBottom:120,padding:20 }}
          enableOnAndroid
          extraScrollHeight={-200}
          enableAutomaticScroll={true}
          keyboardShouldPersistTaps="handled"
          
          >

         

            <View style={[styles.field]}>
              <Text style={Colors.inputlable}>First Name</Text>
              <TextInput
                placeholder=" Enter your First Name"
                autoComplete="off"
                style={Colors.inputbox}
                value={firstName}
                onChangeText={(text) => setFirstName(text)}
                placeholderTextColor={"gray"}
              />
              {
                frmError.firstName && <Text style={Colors.errText}>First name is required.</Text>
              }
            </View>
            <View style={[styles.field]}>
              <Text style={Colors.inputlable}>Last Name</Text>
              <TextInput
                placeholder=" Enter your Last Name"
                autoComplete="off"
                style={Colors.inputbox}
                value={lastName}
                onChangeText={(text) => setLastName(text)}
                placeholderTextColor={"gray"}
              />
              {
                frmError.lastName && <Text style={Colors.errText}>Last name is required.</Text>
              }
            </View>
            <View style={styles.field}>
              <Text style={Colors.inputlable}>Email</Text>
              <TextInput
                placeholder=" Enter your email"
                autoComplete="off"
                style={Colors.inputbox}
                value={email}
                onChangeText={(text) => setEmail(text)}
                placeholderTextColor={"gray"}
              />
              {
                frmError.email && <Text style={Colors.errText}>Email is required.</Text>
              }
            </View>
            {
              loggedInUserType == "20" &&
              <>

            <View style={styles.field}>
              <Text style={[Colors.inputlable]}>Profile Tagline</Text>
              <TextInput
                placeholder=" Enter profile tagline"
                autoComplete="off"
                multiline={true}
                numberOfLines={5}
                style={[Colors.inputbox,{height:100,alignItems:'flex-start'}]}
                value={tagline}
                onChangeText={(text) => {setTagline(text); setFrmError((prev)=>({...prev,tagline:false}))}}
                placeholderTextColor={"gray"}
              />
              {
                frmError.tagline && <Text style={Colors.errText}>Profile tagline is required.</Text>
              }
            </View>
            <View style={styles.field}>
              <Text style={Colors.inputlable}>Website/Blog</Text>
              <TextInput
                placeholder=" Enter Website/Blog"
                autoComplete="off"
                style={Colors.inputbox}
                value={website}
                onChangeText={(text) => {setWebsite(text); setFrmError((prev)=>({...prev,website:false}))}}
                placeholderTextColor={"gray"}
                />
                {
                  frmError.website && <Text style={Colors.errText}>Website/Blog is required.</Text>
                }
            </View>
                </>
            }
            <View style={styles.field}>
              <Text style={Colors.inputlable}>Date of Birth</Text>
              <TextInput
                ref={inputRef}
                style={Colors.inputbox}
                placeholder="Date of birth"
                placeholderTextColor="grey"
                value={
                  dob
                    ? dob.toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })
                    : ""
                }
                onFocus={() => {
                  inputRef.current?.blur(); // 👈 force blur
                  setShowDate(true);
                }}
                showSoftInputOnFocus={false}
              />

              {showDate && (
                <DateTimePicker
                  testID="dateTimePickerFrom"
                  
                  value={dob || new Date()}
                  mode="date"
                  // minimumDate={new Date()}
                  display="default"
                  onChange={(event, selectedDate) => {
                    // setIsFrmError(false);
                    if (event.type === "set" && selectedDate) {
                      // setFrmError((prevState) => ({ ...prevState, dob: false }));
                      console.log(selectedDate)
                      setFrmError((prev)=>({...prev,dob:false,dob15:false}))
                      setDob(selectedDate);
                    }
                    setShowDate(false); // ✅ hide regardless, but only after checking the event
                  }}
                />
              )}
              {
                frmError.dob && <Text style={Colors.errText}>Date of Birth is required.</Text>
              }
              {
                frmError.dob15 && <Text style={Colors.errText}>You must be at least 15 years old.</Text>
              }

            </View>
            <View style={styles.field}>
              <Text style={Colors.inputlable}>Gender</Text>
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
                  placeholder="Select Gender"
                  data={genderArr}
                  search={false}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  // placeholder={!isFocus ? "Select item" : "..."}
                  searchPlaceholder="Search..."
                  placeholderStyle={{ color: "grey" }}
                  value={gender}
                  // onFocus={() => setIsFocus(true)}
                  // onBlur={() => setIsFocus(false)}
                  onChange={(item) => {
                    setGender(item.value);
                    setFrmError((prev) => ({ ...prev, gender: false }));
                    console.log(item.value)
                    // setIsFrmError(false);
                    // setFrmError((prevState) => ({ ...prevState, company: false }));
                  }}
                />
              </View>
              {
                frmError.gender && <Text style={Colors.errText}>Please select gender.</Text>
              }
            </View>






            {
              loggedInUserType == "20" &&
              <>
            <View style={Colors.feild}>
              <Text style={Colors.inputlable}>How many year of experiences do you have in teaching? </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={[styles.pickerWrapper,{width:"45%"}]}>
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
          placeholder="Years"
          data={expInYearsData}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          // placeholder={!isFocus ? "Select item" : "..."}
          searchPlaceholder="Search..."
          placeholderStyle={{ color: "grey" }}
          value={expInYears}
          // onFocus={() => setIsFocus(true)}
          // onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            // setSelectedCompany(item.value);
            console.log(item.value,typeof(item.value))
            setExpInYears(item.value)
            setFrmError((prevState) => ({ ...prevState, expYears: false }));

            // setEducation(item.value);
            // setFrmError((prev)=>({...prev,edu:false}));
            // setIsFrmError(false);
          }}
        />
      </View>
                 <View style={[styles.pickerWrapper,{width:"45%"}]}>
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
          placeholder="Months"
          data={expInMonthsData}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          // placeholder={!isFocus ? "Select item" : "..."}
          searchPlaceholder="Search..."
          placeholderStyle={{ color: "grey" }}
          value={expInMonths}
          // onFocus={() => setIsFocus(true)}
          // onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            // setSelectedCompany(item.value);
            console.log(item.value)
            setExpInMonths(item.value)
            setFrmError((prevState) => ({ ...prevState, expMonth: false }));
            // setEducation(item.value);
            // setFrmError((prev)=>({...prev,edu:false}));
            // setIsFrmError(false);
          }}
        />
      </View>
              </View>
              {
                frmError.expYears && <Text style={Colors.errText}>Experience in years is required.</Text>
              }
              {
                frmError.expMonth && <Text style={Colors.errText}>Experience in months is required.</Text>
              }
            </View>

            <View style={{ marginTop:5 }}>
              <TextInput
                style={[Colors.inputbox, { zIndex: 1 }]}
                placeholder="Enter your Pincode or locality"
                placeholderTextColor="gray"
                value={query}
                onChangeText={(text) => {
                  setQuery(text);
                  setShowList(true);
                  debouncedSearch(text);
                }}
                />
               
            
              {showList && suggestions.length > 0 && (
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
                    zIndex: 1001,
                    elevation: 5,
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
                          console.log(item)
                          setQuery(item.title);
                          setQueryId(item.id);
                          setShowList(false);
                          setFrmError((prev)=>({...prev,pinCode:false}))
                          Keyboard.dismiss();
                        }}
                      >
                        <Text style={{ color: "#333" }}>{item.title}</Text>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              )}
               {frmError.pinCode && (
                  <Text style={Colors.errText}>Enter PinCode or locality.</Text>
                )}
            </View>

            <View style={styles.field}>
              <Text style={Colors.inputlable}>Summary of your Experience</Text>
              <TextInput
                placeholder="Write minumum 25 words"
                autoComplete="off"
                multiline={true}
                numberOfLines={5}
                style={[Colors.inputbox,{height:120}]}
                value={summary}
                onChangeText={(text) => {setSummary(text);setFrmError((prev)=>({...prev,summary:false}))}}
                placeholderTextColor={"gray"}
              />
              {                frmError.summary && <Text style={Colors.errText}>Summary is required.</Text>}
            </View>
              
              </>
            }
              <ThemeBtn btnTitle={"Update"} onPress={updateAccount} loadingBtn={updatingAccount}/>
            {/* <View style={styles.nextButton}> */}
            {/* <View style={styles.buttonContainer}>
            </View> */}
           </KeyboardAwareScrollView>
          </KeyboardAvoidingView>
      }
      {/* </ScrollView> */}
    </View>
  );
}

const styles = StyleSheet.create({
  bgMain: {
    backgroundColor: "#fafafd",
    flex: 1,
  },
  // buttonContainer: {
  //   // position: "absolute",
  //   // bottom: 40,
  //   left: 20,
  //   right: 20,
  //   paddingHorizontal: 20,
  //   backgroundColor: "transparent", // No background, to avoid blocking other content
  // },
  nextButton: {
    // position: "absolute",
    // bottom: 40, // Position at the bottom of the screen
    // left: 20,
    // right: 20,
    // padding: 20,
  },
  field: {
    // marginBottom: 10,
  },
  form: {
    marginBottom: 50,
    padding: 20,
  },
  upIcon: {
    backgroundColor: "rgba(151, 199, 255, 0.32)",
    height: 60,
    width: 60,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    padding: 10,
  },
  upText: {
    color: "#95969D",
    fontWeight: 500,
    marginTop: 10,
  },
  editBtn: {
    flexDirection: "row",
    gap: 0,
    backgroundColor: "#0069cb",
    paddingHorizontal: 4,
    borderRadius: 5,
    paddingVertical: 1,
    position: "absolute",
    bottom: 40,
  },
  editText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: 400,
  },
  upView: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#EDF1F3",
    marginVertical: 10,
    backgroundColor: "#fff",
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
  leftside: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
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
    backgroundColor: '#fff'
  },
  img: {
    borderRadius: 80,
    height: 120,
    width: 120,
    alignSelf: 'center'
    // transform: "rotate(45deg)",
  },
  pageName: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.red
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
    width: '40%',
    justifyContent: 'flex-start',
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "#EDF1F3",
    borderRadius: 5,
  },
});

export default PersonalInfo;
