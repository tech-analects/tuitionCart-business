import ThemeBtn from "@/constants/ThemeBtn";
import React, { useContext, useRef, useState } from "react";
// import CheckBox from "react-native-checkbox";
import {
  ActivityIndicator,
  FlatList,
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { router, useRouter } from "expo-router";
// import { Checkbox } from "react-native-paper";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { UserContext } from "../UserContext";
// import { ImagesPath } from "@/constants/ImagesPath";
import Animated, { FadeInDown } from "react-native-reanimated";
// import {BASE_URL} from "../../urlPath";
// import apiInstance from "../interceptors";
import { Feather } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
// import usePushToken from "../token";
// import analytics from "@react-native-firebase/analytics"
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ImagePaths } from "@/constants/ImagePaths";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { RadioButton } from "react-native-paper";
import { Colors } from "@/constants/Colors";
import { Dropdown } from "react-native-element-dropdown";
import apiInstance from "../interceptors";
// import * as Analytics from 'expo-firebase-analytics';
import debounce from "lodash.debounce";

function Login() {
  const [selectedTab, setSelectedTab] = useState("login");

    const router = useRouter();
     const navigation = useNavigation();
       const goBack = () => {
         navigation.goBack();
       };

      const [signUpAs, setSignUpAs] = useState("Trainer");

  return (

     <SafeAreaView style={styles.container}>
          <ImageBackground
            source={ImagePaths.loginBg}
            style={styles.background}
            resizeMode="cover"
          >

            <KeyboardAwareScrollView
contentContainerStyle={{ paddingBottom:0 }}
enableOnAndroid
extraScrollHeight={0}
// keyboardShouldPersistTaps="handled"

>

              <View style={styles.overlay}>
            {/* <Image source={ImagePaths.logo} style={{width:200,height:60,alignSelf:'center',marginBottom:10}} contentFit="fill"
             transition={1000}/> */}
            <Text style={[Colors.mainTitle,{textAlign:'center'}]}>Sign Up</Text>
            
            <View style={styles.rowRadio}>
            <TouchableOpacity style={[styles.radioOption,{borderColor:signUpAs == "Trainer" ? 'red' :  Colors.inputbox.borderColor}]}  onPress={() => setSignUpAs("Trainer")}>
                <RadioButton
                  value="male"
                  status={signUpAs == "Trainer" ? "checked" : "unchecked"}
                  onPress={() => setSignUpAs("Trainer")}
                  color={Colors.red}
                  uncheckedColor={Colors.red}
                  mode={Platform.OS === 'ios' ? 'ios' : 'android'}
                  
                />
                <Text style={[
  Colors.inputlable,
  {
    color: signUpAs === "Trainer" ? "red" : "#6C7278",
    fontWeight: signUpAs === "Trainer" ? "600" : "normal"
  }
]}
 onPress={() => setSignUpAs("Trainer")}>
                  Trainer
                </Text>
              </TouchableOpacity>
            <TouchableOpacity style={[styles.radioOption,{borderColor:signUpAs == "Institute" ? 'red' :  Colors.inputbox.borderColor}]}  onPress={() => setSignUpAs("Institute")}>
                <RadioButton
                  value="male"
                  status={signUpAs == "Institute" ? "checked" : "unchecked"}
                  onPress={() => setSignUpAs("Institute")}
                    color={Colors.red}
                  uncheckedColor={Colors.red}
                  mode={Platform.OS === 'ios' ? 'ios' : 'android'}
                  
                />
                <Text  style={[Colors.inputlable,{
    color: signUpAs === "Institute" ? "red" : "#6C7278",
    fontWeight: signUpAs === "Institute" ? "600" : "normal"
  }]} onPress={() => setSignUpAs("Institute")}>
                  Institute
                </Text>
              </TouchableOpacity>
            </View>
            <SignInForm as={signUpAs}/>
             <Text style={[Colors.subtitle,{marginTop:10,textAlign:'center'}]}>Already have an account? 
                        <Text style={{color:Colors.red}} onPress={goBack}> Sign In </Text></Text>

        </View>
</KeyboardAwareScrollView>
          </ImageBackground>
        </SafeAreaView>
  );
}


export function SignInForm({as}) {
  const router = useRouter();
//   const { setIsLoggedIn } = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [instituteName, setInstituteName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [category, setCategory] = useState("");
  const [selectedGender, setSelectedGender] = useState("");
  const [passwordShow, setPasswordShow] = useState(true);
  const [loading, setLoading] = useState(false);
  const [confirmPasswordShow, setConfirmPasswordShow] = useState(true);
  const [err, setErr] = useState("");
  const [errMsg, setErrMsg] = useState("");

//    const token = usePushToken();
  // console.log("device token is",token)

   const goToVerifyCode=(code,phone,id)=>{
      console.log(code)
      router.push({
        pathname:'/(auth)/verify',
        params:{code:code,phone:phone,userId:id}
      })
    }


  const [frmError, setFrmError] = useState({
    email: false,
    password: false,
    cPassword: false,
    fName: false,
    lName: false,
    instituteName: false,
    phone: false,
    pinCode: false,
    category: false,
    gender: false,
    samePass: false,
    invalidEmail: false,
    invalidPhone: false,
  });


    const [query, setQuery] = useState("");
    const [queryLoading, setQueryLoading] = useState(false);
    const [queryId, setQueryId] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showList, setShowList] = useState(false);
    
    const [queryCat, setQueryCat] = useState("");
    const [queryCatId, setQueryCatId] = useState("");
    const [queryLoadingCat, setQueryLoadingCat] = useState(false);
     const [suggestionsCat, setSuggestionsCat] = useState([]);
  const [showListCat, setShowListCat] = useState(false);

   const handleSelect = (item) => {
    setQuery(item.title);
    setShowList(false);
    Keyboard.dismiss();
  };


  const debouncedSearch = useRef(debounce((text) => handleSearch(text), 500)).current;
  const debouncedSearchCat = useRef(debounce((text) => handleSearchCat(text), 500)).current;

  const handleSearch = async (text) => {
  setQuery(text);
  
  if (text.length < 3) {
    setSuggestions([]);
    return;
  }
  
  try {
    setQueryLoading(true)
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
  finally{
    setQueryLoading(false)
  }
};


  const handleSearchCat = async (text) => {
  setQueryCat(text);

  if (text.length < 3) {
    setSuggestionsCat([]);
    return;
  }

  try {
    setQueryLoadingCat(true)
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
  finally{
    setQueryLoadingCat(false)
  }
};


  // const signUpAccount = () => {
  //   setIsLoggedIn(true);
  //   router.push("/home");
  // };

  const navigation = useNavigation();
//    const goToVerifyUser = (otp, userId, screen) => {
//      // navigation.navigate("verifyCode");
//      console.log(otp);
//      navigation.navigate("verifyUser", {
//        otp: otp,
//        userId: userId,
//      });
//      // router.push("/")
//    };


    const genderArr = [
        {
            label:'Male',value:10
        },
        {
            label:'Female',value:20
        },
        {
            label:'Other',value:30
        }
    ]



    const signUpAccount = async () => {
    try {
      console.log(selectedGender)
      if( as == "Institute" && !instituteName){
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, instituteName: true }));
        return;
      }
      if (!firstName) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, fName: true }));
        return;
      }
      if (!lastName) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, lName: true }));
        return;
      }
      if (!email) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, email: true }));
        return;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
         setErr(true);
         setFrmError((prevState) => ({ ...prevState, invalidEmail: true }));
        return;
      }
      if (!phone) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, phone: true }));
        return;
      }
      if (phone.length !== 10) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, invalidPhone: true }));
        return;
      }
      if (!selectedGender) {
         console.log("hello",selectedGender)
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, gender: true }));
        return;
      }
       if (!queryCat || !queryCatId) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, category: true }));
        return;
      }
      if (!query || !queryId) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, pinCode: true }));
        return;
      }
      if (!password) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, password: true }));
        return;
      }
      if (!confirmPassword) {
        // Alert.alert("Select the sales person")
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, cPassword: true }));
        return;
      }
      if (password !== confirmPassword) {
        setErr(true);
        setFrmError((prevState) => ({ ...prevState, samePass: true }));
        return;
      }
      setLoading(true);
      // const url = `${BASE_URL}login`;
      const formdata = new FormData();
      let userType = as == "Trainer" ? 20 : 30
      formdata.append("user_type", userType);
      formdata.append("first_name", firstName);
      formdata.append("last_name", lastName);
      formdata.append("email", email);
      formdata.append("country_code", "+91");
      formdata.append("phone", phone);
      formdata.append("gender", selectedGender);
      formdata.append("location_id", queryId);
      formdata.append("sub_category_id", queryCatId);
      formdata.append("password", password);
      if(as == "Institute"){
        formdata.append("institute_name", instituteName);
      }
      console.log("sign up accoount",formdata)
      const response = await apiInstance.post("register-send-otp", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log("signup",formdata)
      console.log(response.data);
      if (response.data.code == 200) {
         goToVerifyCode(response.data.otp,phone,response.data.user_id);
        // goToVerifyUser(response.data.otp,response.data.user_id)r
      }
      else{
        setErr(response.data.message)
        console.log(response.data.message)
      }
    } catch (error) {
      // setErrMsg(true);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    // <KeyboardAvoidingView
    //   behavior="height"
    //   keyboardVerticalOffset={60}
    //   // style={{backgroundColor:"yellow"}}
    //    style={{ flex: 1 }}
    // >
    <KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior={Platform.OS === "ios" ? "height" : "height"}
  keyboardVerticalOffset={0}
>
<KeyboardAwareScrollView
contentContainerStyle={{ paddingBottom:0 }}
enableOnAndroid
extraScrollHeight={-100}
// keyboardShouldPersistTaps="handled"

>

        {/* <Animated.ScrollView
          entering={FadeInDown.duration(500).delay(200)}
          style={[styles.loginForm]}
           contentContainerStyle={{ paddingBottom: 20 }}
        > */}
          {/* <View style={styles.fnamePart}>
           
            <View style={styles.field}>
              <Text style={Colors.inputlable}>Last Name</Text>
              <TextInput
                placeholder="Enter Last name"
                style={[Colors.inputbox, { width: 150 }]}
                value={lastName}
                onChangeText={(text) => {
                  setLastName(text);
                  setFrmError((prevState) => ({
                    ...prevState,
                    lName: false,
                  }));
                }}
              />
            </View>
          </View> */}
          {
            as == "Institute"
            &&
            <View style={Colors.feild}>
            {/* <Text style={Colors.inputlable}>Name</Text> */}
            <TextInput
              placeholder="Enter Institute name"
              style={Colors.inputbox}
              placeholderTextColor={"gray"}
              value={instituteName}
              onChangeText={(text) => {
                setInstituteName(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  instituteName: false,
                }));
              }}
            />
            {frmError.instituteName && <Text style={Colors.errText}>Enter Institute Name.</Text>}
          </View>
          }
          {
            as == "Trainer"
            ?
            <>
            <View style={Colors.feild}>
            {/* <Text style={Colors.inputlable}>Name</Text> */}
            <TextInput
              placeholder="Enter First Name"
              style={Colors.inputbox}
              placeholderTextColor={"gray"}
              value={firstName}
              onChangeText={(text) => {
                setFirstName(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  fName: false,
                }));
              }}
            />
          </View>
           {frmError.fName && (
            <Text style={Colors.errText}>Enter First Name.</Text>
          )}
            <View style={Colors.feild}>
            {/* <Text style={Colors.inputlable}>Name</Text> */}
            <TextInput
              placeholder="Enter Last Name"
              style={Colors.inputbox}
              placeholderTextColor={"gray"}
              value={lastName}
              onChangeText={(text) => {
                setLastName(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  lName: false,
                }));
              }}
            />
          </View>
          {frmError.lName && (
            <Text style={Colors.errText}>Enter Last Name.</Text>
          )}
            </>
          :
          <>
          <View style={Colors.feild}>
            {/* <Text style={Colors.inputlable}>Name</Text> */}
            <TextInput
              placeholder="Enter Owner's First Name"
              style={Colors.inputbox}
              placeholderTextColor={"gray"}
              value={firstName}
              onChangeText={(text) => {
                setFirstName(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  fName: false,
                }));
              }}
            />
          {frmError.fName && (
            <Text style={Colors.errText}>Enter First Name.</Text>
          )}
          </View>
          <View style={Colors.feild}>
            {/* <Text style={Colors.inputlable}>Name</Text> */}
            <TextInput
              placeholder="Enter Owner's Last Name"
              style={Colors.inputbox}
              placeholderTextColor={"gray"}
              value={lastName}
              onChangeText={(text) => {
                setLastName(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  lName: false,
                }));
              }}
            />
          {frmError.lName && (
            <Text style={Colors.errText}>Enter Last Name.</Text>
          )}
          </View>
          </>
          }

          <View style={Colors.feild}>
            <TextInput
              placeholder=" Enter your Email ID"
              style={Colors.inputbox}
              value={email}
              placeholderTextColor={"gray"}
              onChangeText={(text) => {
                setEmail(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  email: false,
                  invalidEmail: false,
                }));
              }}
              keyboardType="email-address"
            />
          </View>
          {frmError.email && <Text style={Colors.errText}>Enter Email.</Text>}
          {frmError.invalidEmail && (
            <Text style={Colors.errText}>Enter valid Email.</Text>
          )}

        <View style={[Colors.feild,{flexDirection:'row',gap:2}]}>
            <TextInput value="+91" editable={false}  style={[Colors.inputbox,{width:"18%",alignItems:'center',color:'gray'}]}/>
            <TextInput
              placeholder=" Enter your Phone Number"
             style={[Colors.inputbox,{width:"81%"}]}
              placeholderTextColor={"gray"}
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  phone: false,
                  invalidPhone: false,
                }));
              }}
              keyboardType="phone-pad"
            />
          </View>
          {frmError.phone && (
            <Text style={Colors.errText}>Enter Phone Number.</Text>
          )}
          {frmError.invalidPhone && (
            <Text style={Colors.errText}>Enter valid Phone Number.</Text>
          )}

          <View style={styles.pickerWrapper}>
        <Dropdown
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
          value={selectedGender}
          // onFocus={() => setIsFocus(true)}
          // onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            setSelectedGender(item.value);
            console.log(item.value)
            setErr(false);
            setFrmError((prevState) => ({ ...prevState, gender: false }));
          }}
        />
      </View>
      {frmError.gender && <Text style={Colors.errText}>Select Gender.</Text>}

      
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
      {
      queryLoadingCat && 
      <ActivityIndicator color={Colors.red} size={'small'} style={{position:'absolute',top:'30%',right:5,zIndex:1001}}/>
    }
    {frmError.category && (
      <Text style={Colors.errText}>Select Category.</Text>
    )}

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
              setQueryCatId(item.id);
              console.log("cat",item.id)
              setShowListCat(false);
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
<View style={{ marginTop:5 }}>
   
  <TextInput
    style={[Colors.inputbox, { zIndex: 1 }]}
    placeholder="Enter Pincode or Locality"
    placeholderTextColor="gray"
    value={query}
    onChangeText={(text) => {
      setQuery(text);
      setShowList(true);
      debouncedSearch(text);

    }}
    />
   {
      queryLoading && 
      <ActivityIndicator color={Colors.red} size={'small'} style={{position:'absolute',top:'30%',right:5,zIndex:100}}/>
    }
    {frmError.pinCode && (
      <Text style={Colors.errText}>Enter PinCode or locality.</Text>
    )}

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
              console.log("location",item)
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
</View>



          <View style={Colors.feild}>
            <TextInput
              placeholder=" Enter Password"
              style={Colors.inputbox}
              placeholderTextColor={"gray"}
              secureTextEntry={passwordShow}
              value={password}
              onChangeText={(text) => {
                setPassword(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  password: false,
                  samePass:false
                }));
              }}
            />
            <TouchableOpacity
              style={{ position: "absolute", right: 15, top: "30%" }}
              onPress={() => setPasswordShow(!passwordShow)}
            >
              <Feather
                name={passwordShow ? "eye" : "eye-off"}
                size={20}
                color="grey"
              />
            </TouchableOpacity>
          </View>
          {frmError.password && (
            <Text style={Colors.errText}>Enter Password.</Text>
          )}

          <View style={Colors.feild}>
            <TextInput
              placeholder=" Confirm Password"
              placeholderTextColor={"gray"}
              style={Colors.inputbox}
              secureTextEntry={confirmPasswordShow}
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                setFrmError((prevState) => ({
                  ...prevState,
                  cPassword: false,
                  samePass: false,
                }));
              }}
            />
            <TouchableOpacity
              style={{ position: "absolute", right: 15, top: "30%" }}
              onPress={() => setConfirmPasswordShow(!confirmPasswordShow)}
            >
              <Feather
                name={confirmPasswordShow ? "eye" : "eye-off"}
                size={20}
                color="grey"
              />
            </TouchableOpacity>
          </View>
          {frmError.cPassword && (
            <Text style={Colors.errText}>Enter Confirm Password.</Text>
          )}
          {frmError.samePass && (
            <Text style={Colors.errText}>
              Password and Confirm Password are not same.
            </Text>
          )}
          {/* {errMsg && (
            <Text style={Colors.errText}>
              There is an error registering you.
            </Text>
          )} */}
          {
            err && 
            <Text style={Colors.errText}>
              {err}
            </Text>
          }
          <ThemeBtn
            btnTitle={`Sign Up As ${as}`}
            onPress={signUpAccount}
            loadingBtn={loading}
          />
        {/* </Animated.ScrollView> */}
</KeyboardAwareScrollView>

     </KeyboardAvoidingView>
  );
}


const styles = StyleSheet.create({

   container: {
    flex: 1,
    backgroundColor: '#000', // fallback
  },
   containerSugg: {
     zIndex: 10,
       width: "100%",
     position: "relative",
  },
  background: {
    flex: 1,
    padding: 20,
    paddingTop: 80,
     ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    backgroundColor: '#fff', // makes inputs and button visible over image
    padding: 20,
    borderRadius: 20,
    height:"100%"
  },
  rowRadio:{
    flexDirection:'row',
    justifyContent:'space-around',
    marginVertical:20
  },
  radioOption:{
    flexDirection:'row',
    gap:10,
    width:"40%",
    alignItems:'flex-start',
    justifyContent:'center',
    padding:4,
    borderRadius:10,
    borderWidth:1,
    borderColor:Colors.inputbox.borderColor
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
   inputContainer: {
    borderWidth: 1,
    borderColor: "#FC9200",
    borderRadius: 10,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    height: 45,
  },
  listContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderTopWidth: 0,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: "#fff",
    maxHeight:400,
    elevation: 4, // shadow for Android
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    position:'relative'
  },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  itemText: {
    color: "#333",
    fontSize: 15,
  },
});

export default Login;

