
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

function SocialPrf() {
  const navigation = useNavigation();

  const { loggedInUserType } = useContext(UserContext);
  console.log(loggedInUserType)
  // State for gender selection
  const [loading, setLoading] = useState(false);
  const [updatingAccount, setUpdatingAccount] = useState(false);
  const [instagram, setInstagram] = useState("");
    const [linkedin, setLinkedin] = useState("");
    const [facebook, setFacebook] = useState("");
    const [twitter, setTwitter] = useState("");
    const [youtube, setYoutube] = useState("");
    const [website, setWebsite] = useState("");
    const [gmb, setGmb] = useState("");
    const [err, setErr] = useState(false);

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


  const getSocialPrf = async () => {
    try {
      setLoading(true);
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
      const response = await apiInstance.post(`fetch-social-profile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("response of data", response.data);
      if (response.data.status) {
        setInstagram(response.data.data.instagram_url)
        setFacebook(response.data.data.facebook_url)
        setTwitter(response.data.data.twitter_url)
        setLinkedin(response.data.data.linkedin_url)
        setYoutube(response.data.data.youtube_url)
        setGmb(response.data.data.gmb_url)
        setWebsite(response.data.data.website_url)
      }


    } catch (error) {
      console.log("this is err deactivating", error);
      // showErrToast("Unable to update profile!")
    } finally {
      setLoading(false);
    }
  };



  const updateAccount = async () => {
    try {
      setUpdatingAccount(true);
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const userId = await AsyncStorage.getItem("logged_in_user_id");
      formData.append("token", token);
      formData.append("user_id", userId);
      formData.append("instagram_url", instagram);
      formData.append("gmb_url", gmb);
      formData.append("website_url", website);
      formData.append("youtube_url", youtube);
      formData.append("twitter_url", twitter);
      formData.append("facebook_url", facebook);
      formData.append("linkedin_url", linkedin);

      console.log(formData);
      const response = await apiInstance.post(`update-social-profile`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("response of data", response.data);
      if (response.data.status) {
        goBack();
        showToast("Social Profiles updated successfully!")
      }


    } catch (error) {
      console.log("this is err deactivating", error);
      showErrToast("Unable to update Spcial Profile!")
    } finally {
      setUpdatingAccount(false);
    }
  };

  const router = useRouter();

  const goToNotifications = () => {
    router.push("/notifications")
  }

  useEffect(() => {
    getSocialPrf();
  }, []);


      // const currentYear = new Date().getFullYear();
 



  return (
    <View style={styles.bgMain}>
      <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Social Profiles</Text>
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
          contentContainerStyle={{ paddingBottom:80,padding:15,backgroundColor:"#fff",margin:15,borderRadius:20,  shadowColor: "lightgray",
          shadowOffset: { width: 0, height: 0 },
          shadowRadius: 5,
          shadowOpacity: 0.8,
          elevation: 2,
          borderWidth: 0.5,
          borderColor: "#e2e2e2", }}
          enableOnAndroid
          extraScrollHeight={-200}
          // keyboardShouldPersistTaps="handled"
          
          >
            <Text  style={styles.headerTitle}>Manage Social Information</Text>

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
   headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#001D34",
    marginBottom:20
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

export default SocialPrf;
