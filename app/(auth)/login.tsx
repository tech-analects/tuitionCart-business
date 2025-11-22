import React, { useContext, useState } from 'react';
import { View, Text, ImageBackground, StyleSheet, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ImagePaths } from '../../constants/ImagePaths';
import { Colors } from '@/constants/Colors';
import ThemeBtn from '@/constants/ThemeBtn';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { UserContext } from '../UserContext';
import apiInstance from '../interceptors';
import usePushToken from '../token';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const Login = () => {

  const [err,setErr] = useState(null);
  const [phone,setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  let token = usePushToken();
  console.log(token)

  const {setIsLoggedIn} = useContext(UserContext)

    const router = useRouter();
    const goToSignUp=()=>{
        router.push('/(auth)/signUp')
    }

    const goToVerifyCode=(code,phone,id)=>{
      console.log(code)
      router.push({
        pathname:'/(auth)/verify',
        params:{code:code,phone:phone,userId:id}
      })
    }

    const login = async () => {
    try {
      if (!phone || (phone && phone.length !== 10)) {
        // Alert.alert("Select the sales person")
        setErr("Enter valid Phone Number");
        return;
      }
      setLoading(true);
      const formdata = new FormData();
      formdata.append("phone", phone);
      // const trimmedToken = token
      //   .replace("ExponentPushToken[", "")
      //   .replace("]", "");
      // formdata.append("token", trimmedToken);
      console.log(formdata)
      const response = await apiInstance.post("login", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.code == 200) {
        console.log(response)
      //   console.log(response.data,response.data.data.profile_url)
      //   setLoggedInUserName(response.data.data.user_name);
      //   setLoggedInUserImg(response.data.data.profile_url);
      //   let user_token = response.data.token;
      //   let user_id = response.data.data.user_id || "";
      //   let user_type = response.data.data.user_type || "";
      //   let user_name = response.data.data.user_name || "";
      //   let user_email = response.data.data.user_email || "";
      //   let user_gender = response.data.data.user_gender || "";
      //   let user_dob = response.data.data.user_dob || "";
      //   let user_img = response.data.data.profile_url || "";
      //   console.log(user_token,user_id,user_type)
      //   await AsyncStorage.setItem("logged_in_user_token", user_token);
      //   await AsyncStorage.setItem("logged_in_user_type", user_type);
      //   await AsyncStorage.setItem("logged_in_user_id", user_id);
      //   await AsyncStorage.setItem("logged_in_user_name", user_name);
      //   await AsyncStorage.setItem("logged_in_user_email", user_email);
      //   await AsyncStorage.setItem("logged_in_user_gender", user_gender);
      //   await AsyncStorage.setItem("logged_in_user_dob", user_dob);
      //   await AsyncStorage.setItem("logged_in_user_img", user_img);
      //   const hasLaunched = await AsyncStorage.getItem("hasLaunched");
      //   await AsyncStorage.removeItem('otp_attempts');
      //   // logEventsLogin();
      // console.log("hasLaunched from login",hasLaunched)
        // setIsLoggedIn(true);
        goToVerifyCode(response.data.otp,phone,response.data.user_id);
      } else {
        setErr(response.data.message);
      }
    } catch (error) {
      setErr(error.message);
      console.log(error)
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={ImagePaths.loginBg}
        style={styles.background}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
            <Image source={ImagePaths.logo} style={{width:200,height:60,alignSelf:'center',marginBottom:20}} contentFit="fill"
             transition={1000}/>
            <Text style={[Colors.mainTitle,{textAlign:'center'}]}>Sign In</Text>
            <KeyboardAwareScrollView enableAutomaticScroll={false} extraScrollHeight={100}>

          <View style={Colors.feild}>
            <Text style={Colors.inputlable}>Phone Number</Text>
            <TextInput
              placeholder='Enter phone number'
              placeholderTextColor="gray"
              style={[Colors.inputbox]}
              keyboardType="phone-pad"
              onChangeText={(text)=>{setPhone(text);setErr('')}}
            />
          </View>
          {
            err !== null && <Text style={Colors.errText}>{err}</Text>
          }
            </KeyboardAwareScrollView>


          <ThemeBtn
            btnTitle="Get OTP"
            onPress={login}
            loadingBtn={loading}
          />
          <Text style={[Colors.subtitle,{marginTop:30,textAlign:'center'}]}>Don't have an account? 
            <Text style={{color:Colors.red}} onPress={goToSignUp}> Sign up </Text>
             It's Free!</Text>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // fallback
  },
  background: {
    flex: 1,
    padding: 20,
    paddingTop: 200,
     ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    backgroundColor: '#fff', // makes inputs and button visible over image
    padding: 20,
    borderRadius: 20,
    // height:"50%"
  },
});
