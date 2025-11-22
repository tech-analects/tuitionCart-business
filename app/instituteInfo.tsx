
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
import React, { useContext, useEffect, useRef, useState } from "react";
import {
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
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import apiInstance from "./interceptors";
import debounce from "lodash.debounce";

function InstituteInfo() {
  const navigation = useNavigation();

  const genderArr = [
    {
      label: 'Male', value: 0
    },
    {
      label: 'Female', value: 1
    },
    {
      label: 'Other', value: 10
    }
  ]

  // const { loggedInUserImg, setLoggedInUserImg, loggedInUserName, loggedInUserGender, loggedInUserdob, setLoggedInUserDob, setLoggedInUserGender, setLoggedInUserName } = useContext(UserContext);
  // State for gender selection
  const [loading, setLoading] = useState(false);
  const [instiName, setInstiName] = useState("");
  const [name, setName] = useState("");
  const [instiEmail, setInstiEmail] = useState("");
  const [instiTagline, setInstiTagline] = useState("");
  const [instiSummary, setInstiSummary] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [location, setLocation] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [gender, setGender] = useState(null);
  const [year, setYear] = useState("");

  const [instagram, setInstagram] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [facebook, setFacebook] = useState("");
  const [twitter, setTwitter] = useState("");
  const [youtube, setYoutube] = useState("");
  const [website, setWebsite] = useState("");
  const [gmb, setGmb] = useState("");
  const [err, setErr] = useState(false);



  // console.log(typeof loggedInUserGender, loggedInUserdob)

  const [frmError, setFrmError] = useState({
    instiName: false,
    instiEmail: false,

  })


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




  const getInstituteInfo = async () => {
    try {
     
      setLoading(true);
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
      const response = await apiInstance.post(`user/fetch-institute-profile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("response of data", response.data,response.data.data.established_year);
      if (response.data.status) {
        setInstiName(response.data.data.institute_name || "");
        setQuery(response.data.data.institute_location || "");
        setQueryId(response.data.data.location_id || "");
        setInstiEmail(response.data.data.email || "");
        setInstiTagline(response.data.data.profile_tagline || "");
        setInstiSummary(response.data.data.profile_summary || "");
        setAddress(response.data.data.address || "");
        setLandmark(response.data.data.landmark || "");
        // setQuery(response.data.data.location || "");
        setYear(Number(response.data.data.established_year) || "");
        // setQuery("Pune");
        setZipCode(response.data.data.zip_code || "");
        setInstagram(response.data.data.instagram_url || "");
        setFacebook(response.data.data.facebook_url || "");
        setTwitter(response.data.data.twitter_url || "");
        setYoutube(response.data.data.youtube_url || "");
        setWebsite(response.data.data.website_url || "");
        setGmb(response.data.data.gmb_url || "");

      }


    } catch (error) {
      console.log("this is err deactivating", error);
      // showErrToast("Unable to update profile!")
    } finally {
      setLoading(false);
    }
  };

  const [updatingAccount, setUpdatingAccount] = useState(false)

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

       const currentYear = new Date().getFullYear();
  const years = [];

  for (let year = currentYear; year >= 1985; year--) {
    let obj = { label: year.toString(), value: year };
    years.push(obj);
  }


  const updateAccount = async () => {
    try {
       if(!instiName){
        setFrmError((prev)=>({...prev,instiName:true}))
        setErr(true)
        return;
      }
      if(!instiEmail){
        setFrmError((prev)=>({...prev,instiEmail:true}))
        setErr(true)
        return;
      }
      setUpdatingAccount(true);
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
      formData.append("institute_name", instiName);
      formData.append("email", instiEmail);
      formData.append("profile_tagline", instiTagline);
      // let dateToPass = dob.toISOString().split("T")[0];
      formData.append("established_year", year);
      formData.append("profile_summary", instiSummary);
      formData.append("address", address);
      formData.append("landmark", landmark);
      formData.append("location_id", queryId);
      formData.append("zip_code", zipCode);
      formData.append("instagram_url", instagram);
      formData.append("linkedin_url", linkedin);
      formData.append("facebook_url", facebook);
      formData.append("twitter_url", twitter);
      formData.append("youtube_url", youtube);
      formData.append("website_url", website);
      formData.append("gmb_url", gmb);

      console.log(formData);
      const response = await apiInstance.post(`user/update-institute-profile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("response of data", response.data);
      if (response.data.status) {
        goBack();
        showToast(response.data.message)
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
    getInstituteInfo();
  }, [])


  return (
    <View style={styles.bgMain}>
      <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Institute Information</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>
      {/* <ScrollView style={styles.form}> */}

      {/* <ScrollView style={{ flex: 1, padding: 20 }} contentContainerStyle={{paddingBottom:50}}>
       */}
      {/* <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      > */}
        <KeyboardAwareScrollView
          contentContainerStyle={{ paddingBottom: 80, paddingHorizontal: 20 }}
          enableOnAndroid={true}
          extraScrollHeight={100}
          // keyboardShouldPersistTaps="handled"
          // showsVerticalScrollIndicator={false}
          // enableAutomaticScroll={true}
        >


          <View style={[styles.field]}>
            <Text style={Colors.inputlable}>Institute Name</Text>
            <TextInput
              placeholder=" Enter Institute Name"
              autoComplete="off"
              style={Colors.inputbox}
              value={instiName}
              onChangeText={(text) => { setInstiName(text); setFrmError((prev) => ({ ...prev, instiName: false }));setErr(false) }}
              placeholderTextColor={"gray"}
            />
          </View>
            {
              frmError.instiName && <Text style={Colors.errText}>Enter Name of the Institute</Text>
            }
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Institute Email</Text>
            <TextInput
              placeholder=" Enter Institute Email"
              autoComplete="off"
              style={Colors.inputbox}
              value={instiEmail}
              onChangeText={(text) => { setInstiEmail(text); setFrmError((prev) => ({ ...prev, instiEmail: false }));setErr(false) }}
              placeholderTextColor={"gray"}
            />
            {
              frmError.instiEmail && <Text style={Colors.errText}>Enter Email of the Institute</Text>
            }
          </View>
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Institute Tagline</Text>
            <TextInput
              placeholder=" Enter Institute Tagline"
              autoComplete="off"
              style={Colors.inputbox}
              value={instiTagline}
              onChangeText={(text) => { setInstiTagline(text) }}
              placeholderTextColor={"gray"}
            />
          </View>
          <View style={styles.field}>
              <Text style={Colors.inputlable}>Institute Established Year</Text>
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
                  placeholder="Select Institute Established Year"
                  data={years}
                  search={false}
                  maxHeight={300}
                  labelField="label"
                  valueField="value"
                  // placeholder={!isFocus ? "Select item" : "..."}
                  searchPlaceholder="Search..."
                  placeholderStyle={{ color: "grey" }}
                  value={year}
                  // onFocus={() => setIsFocus(true)}
                  // onBlur={() => setIsFocus(false)}
                  onChange={(item) => {
                    setYear(item.value);
                    console.log(item)
                    // setIsFrmError(false);
                    // setFrmError((prevState) => ({ ...prevState, company: false }));
                  }}
                />
              </View>
            </View>
          <View style={styles.field}>
            <Text style={Colors.inputlable}>About Your Institute</Text>
            <TextInput
              placeholder=" Enter About your Institute"
              autoComplete="off"
              style={styles.textArea}
              value={instiSummary}
              onChangeText={(text) => { setInstiSummary(text); setFrmError((prev) => ({ ...prev, instiSummary: false })) }}
              multiline
              numberOfLines={4}
              placeholderTextColor="grey"
            />
          </View>
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Address</Text>
            <TextInput
              placeholder=" Enter Institute Address"
              autoComplete="off"
              style={Colors.inputbox}
              value={address}
              onChangeText={(text) => { setAddress(text); setFrmError((prev) => ({ ...prev, address: false })) }}
              placeholderTextColor={"gray"}
            />
          </View>
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Landmark</Text>
            <TextInput
              placeholder=" Enter landmark"
              autoComplete="off"
              style={Colors.inputbox}
              value={landmark}
              onChangeText={(text) => { setLandmark(text); setFrmError((prev) => ({ ...prev, landmark: false })) }}
              placeholderTextColor={"gray"}
            />
          </View>
         <View >
          <Text style={Colors.inputlable}>Institute Location</Text>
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
                    top: 80,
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
            </View>
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Zip Code</Text>
            <TextInput
              placeholder=" Enter Zip Code"
              autoComplete="off"
              style={Colors.inputbox}
              value={zipCode}
              onChangeText={(text) => { setZipCode(text); setFrmError((prev) => ({ ...prev, zip: false })) }}
              placeholderTextColor={"gray"}
            />
          </View>
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Instagram Profile URL</Text>
            <TextInput
              placeholder="https://www.instagram.com/username"
              autoComplete="off"
              style={Colors.inputbox}
              value={instagram}
              onChangeText={setInstagram}
              placeholderTextColor={"gray"}
            />
          </View>
          

          {/* Facebook */}
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Facebook Profile URL</Text>
            <TextInput
              placeholder="https://www.facebook.com/username"
              autoComplete="off"
              style={Colors.inputbox}
              value={facebook}
              onChangeText={setFacebook}
              placeholderTextColor={"gray"}
            />
          </View>

          {/* Twitter */}
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Twitter Profile URL</Text>
            <TextInput
              placeholder="https://www.twitter.com/username"
              autoComplete="off"
              style={Colors.inputbox}
              value={twitter}
              onChangeText={setTwitter}
              placeholderTextColor={"gray"}
            />
          </View>

          {/* YouTube */}
          <View style={styles.field}>
            <Text style={Colors.inputlable}>YouTube Profile URL</Text>
            <TextInput
              placeholder="https://www.youtube.com/channel/xxxx"
              autoComplete="off"
              style={Colors.inputbox}
              value={youtube}
              onChangeText={setYoutube}
              placeholderTextColor={"gray"}
            />
          </View>

          <View style={styles.field}>
            <Text style={Colors.inputlable}>LinkedIn URL</Text>
            <TextInput
              placeholder="https://www.linkedin.com/username"
              autoComplete="off"
              style={Colors.inputbox}
              value={linkedin}
              onChangeText={setLinkedin}
              placeholderTextColor={"gray"}
            />
          </View>

          {/* Website */}
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Website URL</Text>
            <TextInput
              placeholder="https://www.testinstitute.com/"
              autoComplete="off"
              style={Colors.inputbox}
              value={website}
              onChangeText={setWebsite}
              placeholderTextColor={"gray"}
            />
          </View>

          {/* Google My Business */}
          <View style={styles.field}>
            <Text style={Colors.inputlable}>Google My Business Profile URL</Text>
            <TextInput
              placeholder="https://g.page/your-business"
              autoComplete="off"
              style={Colors.inputbox}
              value={gmb}
              onChangeText={setGmb}
              placeholderTextColor={"gray"}
            />
          </View>
          {
            err && <Text style={Colors.errText}>You have some invalid feilds!</Text>
          }

          <ThemeBtn btnTitle={"Update"} onPress={updateAccount} loadingBtn={updatingAccount}/>
        </KeyboardAwareScrollView>
      {/* </KeyboardAvoidingView> */}
      {/* </ScrollView> */}
    </View>
  );
}

const styles = StyleSheet.create({
  bgMain: {
    backgroundColor: "#fafafd",
    flex: 1,
  },
  textArea: {
    // width: "90%",
    height: 150,
    borderColor: "lightgrey",
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 10,
    marginBottom: 10,
    padding: 10,
    textAlignVertical: "top",
    fontSize: 16,
    backgroundColor: '#fff'
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    paddingHorizontal: 20,
    backgroundColor: "transparent", // No background, to avoid blocking other content
  },
  nextButton: {
    // position: "absolute",
    // bottom: 40, // Position at the bottom of the screen
    // left: 20,
    // right: 20,
    // padding: 20,
  },
  field: {
    marginBottom: 10,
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

export default InstituteInfo;
