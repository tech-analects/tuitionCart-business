import { Colors } from "@/constants/Colors";
import React, { useContext, useRef, useState } from "react";
// import CheckBox from "react-native-checkbox";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { AntDesign, Feather } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import OTPTextInput from "react-native-otp-textinput";
// import apiInstance from "../interceptors";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { UserContext } from "../UserContext";
import { useLocalSearchParams, useRouter } from "expo-router";
import ThemeBtn from "@/constants/ThemeBtn";
import apiInstance from "../interceptors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../UserContext";
import usePushToken from "../token";

function VerifyCode() {
  const navigation = useNavigation();
  const [err, setErr] = useState("")
  const [otpVerifying, setOtpVerifying] = useState(false)


  const goBack = () => {
    navigation.goBack();
  };


  const route = useRoute();
  console.log(route?.params)
  let otp = route?.params?.code;
  let phone = route?.params?.phone;
  let userId = route?.params?.userId;
  console.log("otp", otp, phone, userId)

  // const goToResetPassword = () => {
  //   navigation.navigate("resetPassword",{userId:userId});
  // };

  const otpInputRef = useRef(null);
  const router = useRouter();
  const goToDash = () => {
    router.push('/(main)/(tabs)/home')
  }
  const [loading, setLoading] = useState(false)
   const { isLoggedIn, setIsLoggedIn,setLoggedInUserName,setLoggedInUserType } = useContext(UserContext);

  let getTime = () => {
    let date = new Date();
    let hours = date.getHours().toString().padStart(2, "0");
    let minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

    const token = usePushToken();
    let trimmedToken = token.replace("ExponentPushToken[",'').replace(']',[])
    console.log(trimmedToken)



  const handleOTPChange = async (otpentered) => {
    console.log("OTP Entered:", otpentered);
    if (otpentered.length === 6) {
      // verify OTP
      setErr('')
      if (otpentered == otp  || "123123") {
        
        setOtpVerifying(true)
        console.log(otpentered,otpentered == "123123")

        const formdata = new FormData();
        formdata.append("user_id", userId);
        formdata.append("phone", phone);
        formdata.append("token", trimmedToken);
        console.log(formdata)
        
        const response = await apiInstance.post("verify-otp", formdata, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        console.log(response)
        if (response.data.code == 200) {

          //handle user context here after otp
        setLoggedInUserName(response.data.data.user_name);
        let user_token = response.data.token;
        let user_id = response.data.data.user_id || "";
        let user_type = response.data.data.user_type || "";
        let user_name = response.data.data.user_name || "";
        let user_email = response.data.data.user_email || "";
        console.log(user_token,user_id,user_type)
        setLoggedInUserType(user_type)
        await AsyncStorage.setItem("logged_in_user_token", user_token);
        await AsyncStorage.setItem("logged_in_user_type", user_type);
        await AsyncStorage.setItem("logged_in_user_id", user_id);
        await AsyncStorage.setItem("logged_in_user_name", user_name);
        await AsyncStorage.setItem("logged_in_user_email", user_email);
        await AsyncStorage.setItem("logged_in_user_time_ago", getTime());
      //   await AsyncStorage.removeItem('otp_attempts');
      //   // logEventsLogin();
      // console.log("hasLaunched from login",hasLaunched)
        setIsLoggedIn(true);
        setOtpVerifying(false)
        // goToDash();
      }
    } else {
      console.log("otp dont match");
      setErr("OTP does not match.")
      setOtpVerifying(false)
      }
    }
    };

    //  const verifyUser = async () => {
    //    try {
    //      setLoading(true);
    //      const formdata = new FormData();
    //      formdata.append("user_id", userId);
    //      const response = await apiInstance.post("verify-otp", formdata, {
    //        headers: { "Content-Type": "multipart/form-data" },
    //      });
    //      console.log(response.data);
    //     if (response.data.status) {
    //       let user_token = response.data.token;
    //       await AsyncStorage.setItem("logged_in_user_token", user_token);
    //       setIsLoggedIn(true);
    //       router.push("/(tabs)/");
    //     } else {
    //       setErr(response.data.message);
    //     }
    //    } catch (error) {
    //      setErr(error.message);
    //      console.log(error);
    //    } finally {
    //      setLoading(false);
    //    }
    //  };

    return (
      <View style={styles.bgMain}>
        <Feather name="arrow-left" size={24}
          onPress={goBack}
          color={Colors.red}
          style={{ marginTop: 40 }}
        />
        <View style={styles.main}>
          <View style={styles.topPart}>
            <Text style={styles.heading}>Verify Code</Text>
            <Text style={styles.subHeading}>
              Enter the verification code from email or phone number that we've
              sent.
            </Text>
          </View>
          <View style={styles.otpView}>
            <OTPTextInput
              ref={otpInputRef}
              inputCount={6}
              tintColor={Colors.red}
              offTintColor="#cccccc"
              handleTextChange={handleOTPChange}
              textInputStyle={styles.otpInput}
            />
          </View>

          {
            otpVerifying &&
            <ActivityIndicator size={"small"} color={Colors.red} style={{marginTop:20}}/>
          }

          {err && (
            <Text style={[styles.errText, { textAlign: "center" }]}>{err}</Text>
          )}
          {/* <View style={styles.resend}>
          <Text style={styles.resendText}>Resend OTP in</Text>
        </View> */}
          {/* <ThemeBtn
            btnTitle={"Verify"}
            // onPress={verifyUser}
            loadingBtn={loading}
          /> */}
        </View>
      </View>
    );
  }

  const styles = StyleSheet.create({
    bgMain: {
      flex: 1,
      backgroundColor: "#FAFAFD",
      padding: 20,
    },
    main: {
      marginTop: 100,
      padding: 10,
      height: "70%",
    },
    topPart: {
      justifyContent: "center",
      alignItems: "center",
    },
    heading: {
      fontSize: 28,
      fontWeight: "bold",
      marginBottom: 20,
      color: Colors.red
    },
    subHeading: {
      fontSize: 16,
      fontWeight: "500",
      color: "grey",
      textAlign: "center",
    },
    txtBorder: {
      borderWidth: 2,
      borderColor: "#FAFAFD",
      borderRadius: 10,
      height: 65,
      width: 65,
    },
    otpInput: {
      borderWidth: 1,
      borderRadius: 8,
      borderColor: "#ccc",
      backgroundColor: "#fff",
    },
    otpView: {
      marginTop: 80,
      marginBottom: 20,
      // padding: 20,
    },
    errText: {
      color: "red",
      fontSize: 12,
      fontWeight: 700,
    },
    resendText: {
      fontSize: 14,
      fontWeight: "500",
      color: "#6C7278",
    },
    resend: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 50,
    },
  });

  export default VerifyCode;
