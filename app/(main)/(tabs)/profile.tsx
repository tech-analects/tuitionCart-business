
import {
  AntDesign,
  Entypo,
  EvilIcons,
  Feather,
  FontAwesome,
  FontAwesome5,
  FontAwesome6,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useContext, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Linking,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, { FadeInDown, withDecay } from "react-native-reanimated";
import { Colors } from "@/constants/Colors";
import { Image } from 'expo-image';
import { ImagePaths } from "@/constants/ImagePaths";
import ThemeBtn from "@/constants/ThemeBtn";
import { SafeAreaView } from "react-native-safe-area-context";
import { UserContext } from "@/app/UserContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import apiInstance from "@/app/interceptors";
import * as ImagePicker from 'expo-image-picker';
import Toast from "react-native-toast-message";

function Profile() {
  const router = useRouter();


    const [loading,setLoading] = useState(false)
    const [logoUploading,setLogoUploading] = useState(false)
    const [imageModalOpen,setImageModalOpen] = useState(false)
    const [removingImage,setRemovingImage] = useState(false)
    const [image,setImage] = useState('');
    const [credits,setCredits] = useState('');
    const [file,setFile] = useState(null);
    const [frmError,setFrmError] = useState({
      photo:false
    })
    const {loggedInUserName,logout,loggedInUserType,setIsLoggedIn,loggedInUserId} = useContext(UserContext);

    let getUserImage=async()=>{
      try {
        setLoading(true);
         let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
       const response = await apiInstance.post(`user/fetch-user-profile-image`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if(response.data.status){
        console.log(response.data);
        setImage(response.data.data)
        setCredits(response.data.credits)
      }
      } catch (error) {
        console.log(error)
      }
      finally{
        setLoading(false)
      }
    }

    let removeProfileImage=async()=>{
      try {
        setRemovingImage(true);
         let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const userId = await AsyncStorage.getItem("logged_in_user_id");
      formData.append("token", token);
      console.log(image)
       const response = await apiInstance.post(`delete-image/${image?.image_id}/${userId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if(response.data.status){
        console.log(response);
        // setImage(response.data.data)
        setImageModalOpen(false);
        showToast("Image deleted successfully")
        getUserImage();
      }
    } catch (error) {
      console.log(error)
      showErrToast("Image was not deleted successfully")
      }
      finally{
        setRemovingImage(false)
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
          Toast.show({
            type: "error",
            text2: "Error",
            text1: msg,
            position: "top",
          });
        };

         const confirmDelete = () => {
  return new Promise((resolve) => {
    Alert.alert(
      "Alert",
      `Do you really want to delete your Account?`,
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

        let getUserTypeEndPoint=(userType)=>{
          switch(userType){
            case "10":
              return "1";
            case "20":
              return "1";
            case "30":
              return "3"; 
            default:
              return "3";  
          }
        }

    let handleUploadImage=async()=>{
      try {
        if(!file){
          setFrmError((prev)=>({...prev,photo:true}))
          return;
        }
        setLogoUploading(true);
         let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const userId = await AsyncStorage.getItem("logged_in_user_id");
      let userTypeEndPoint = getUserTypeEndPoint(loggedInUserType);
      formData.append("token", token);
      if (file) {

        formData.append("file_name", {
          uri: file.uri,
          name: file.name || "profile.jpg",
          type: file.mimeType || "image/jpeg", // or imageFile.type
        });
      }
      console.log(formData)
       const response = await apiInstance.post(`upload-image/${userId}/${userTypeEndPoint}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response);
      if(response.data.status){
        nullFile();
        setImageModalOpen(false);
        showToast("Profile Image has been updated successfully.")
        getUserImage();
      }
      else{
        showErrToast(response.data.message)
      }
    } catch (error) {
      console.log(error)
      showErrToast("Profile Image has not been updated successfully.")
      }
      finally{
        setLogoUploading(false)
      }
    }

    useEffect(()=>{
      getUserImage();
    },[])

    let getTime = () => {
      let date = new Date();
      let hours = date.getHours().toString().padStart(2, "0");
      let minutes = date.getMinutes().toString().padStart(2, "0");
      return `${hours}:${minutes}`;
    };

    let getDiffTime = async () => {
  let oldTime = await AsyncStorage.getItem("logged_in_user_time_ago");
  let newTime = getTime(); // returns HH:MM

  if (!oldTime) return "0 minutes ago";

  let [h1, m1] = oldTime.split(":").map(Number);
  let [h2, m2] = newTime.split(":").map(Number);

  let oldTotal = h1 * 60 + m1;
  let newTotal = h2 * 60 + m2;

  let diff = newTotal - oldTotal;

  if (diff < 0) diff += 24 * 60;

  let hours = Math.floor(diff / 60);
  let mins = diff % 60;

  if (hours > 0) {
    return `${hours} hour${hours > 1 ? "s" : ""} ${mins} min${mins > 1 ? "s" : ""} ago`;
  } else {
    return `${mins} minutes ago`;
  }
};



    const pickImage = async () => {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        // allowsMultipleSelection: true,   // ✅ enable multi-select
        quality: 1,
      });
    
      if (!result.canceled) {
        // result.assets is an array of selected images
        setFrmError((prev)=>({...prev,photo:false}))
        setFile(result.assets[0]);  // store all images
      }
    };

    let nullFile=()=>{
      setFile(null)
    }

     const imageModal = (
    <Modal
      visible={imageModalOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setImageModalOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:20,paddingBottom:10,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
            <Text style={{fontSize:18,color:Colors.red,fontWeight:600}}>Edit Image</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={()=>{setImageModalOpen(false);setFile(null)}}/>
          </View>

          {/* Feedback Input */}

          {
            image?.profile_image_url ?
            <View style={{justifyContent:'center',alignItems:'center'}}>
              <Image source={{uri:image?.profile_image_url}} style={{width:200,height:200,borderRadius:10}}/>
              <ThemeBtn btnTitle="Remove" onPress={removeProfileImage} loadingBtn={removingImage}/>
            </View>  
            :
            file ?
            <View style={{padding:5,borderRadius:15,borderColor:'lightgrey',borderWidth:1,alignItems:'center',justifyContent:"center"}}>
             <View
                   style={{
                     position: "relative",
                     margin: 5,
                   }}
                 >
                   {/* Image */}
                   <Image
                     source={{ uri: file.uri }}
                     style={{ width: 100, height: 100, borderRadius: 10 }}
                   />
             
                   {/* Cross Button */}
                   <TouchableOpacity
                     onPress={() => {
                       setFile(null)
                     }}
                     style={{
                       position: "absolute",
                       top: -8,
                       right: -8,
                       backgroundColor: Colors.red,
                       width: 24,
                       height: 24,
                       borderRadius: 12,
                       alignItems: "center",
                       justifyContent: "center",
                     }}
                   >
                     {/* <Text style={{ color: "white", fontWeight: "bold" }}>x</Text> */}
                     <Entypo name="cross" size={20} color="#fff" />
                   </TouchableOpacity>
                 </View>
             </View> 
            :
            <>
          <TouchableOpacity onPress={pickImage} style={styles.upView}>
                  <View style={styles.upIcon}>
                    <FontAwesome6 name="user-tie" size={30} color={Colors.red} />
                  </View>
                  <View style={styles.editBtn}>
                    <EvilIcons name="pencil" size={18} color="#fff" />
                    <Text style={styles.editText}>Edit</Text>
                  </View>
                  <Text style={styles.upText}>Upload Institute Logo</Text>
                </TouchableOpacity>
          {
            frmError.photo && <Text style={Colors.errText}>Select photo to Upload.</Text>
          }

            </>
          }
        {
          file &&
          <ThemeBtn btnTitle="Update" onPress={handleUploadImage} loadingBtn={logoUploading}/>
        }
          
        </View>
      </View>
    </Modal>
  );

  const [diff, setDiff] = useState(null);

useEffect(() => {
  (async () => {
    const d = await getDiffTime();
    setDiff(d);
  })();
}, []);

   useFocusEffect(
    useCallback(() => {

      // You can fetch data or start listeners here
      // getJobsListing(0);
      getUserImage();
      return () => {
        // Cleanup code (remove listeners, stop timers, etc.)
      };
    }, [])
  );

  const deleteAccount=async()=>{
    try {
       const isConfirmed = await confirmDelete();
    if (!isConfirmed) return; // user cancelled setLoading(true);
         let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
       const response = await apiInstance.post(`deactive-account`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response.data)
      if(response.data.status){ 
         await AsyncStorage.multiRemove([
        "logged_in_user_token",
        "logged_in_user_name",
        // "logged_in_user_gender",
        "logged_in_user_email",
        "logged_in_user_type",
        "logged_in_user_id",
        "logged_in_user_time_ago"
        // 'logged_in_user_dob',
        // "logged_in_user_img"
        // "hasLaunched",
      ]);
      setIsLoggedIn(false);
      }

    } catch (error) {
      console.log(error)
    }
  }





  return (
    <SafeAreaView style={styles.bgMain}>
      <View style={styles.topPart}>
        {
          loading
          ?
          <ActivityIndicator size={"small"} color={Colors.red}/>
          :
          <>
        <View style={styles.topRow}>
          <View style={{alignItems:'center'}}>
          {
            image?.profile_image_url ?
            <Image source={{uri:image?.profile_image_url}} style={{width:60,height:60,borderRadius:70}} transition={1000} contentFit="cover"/>
            :
        <Image source={ImagePaths.user} style={{width:60,height:60,borderRadius:70}} transition={1000} contentFit="cover"/>
          }
          
          <TouchableOpacity onPress={()=>setImageModalOpen(true)} style={{backgroundColor:Colors.red,padding:10,position:"absolute",bottom:-10,borderRadius:50}}>
          <Entypo name="camera" size={18} color="#fff" />
          </TouchableOpacity>
          </View>
        <View>
        <Text style={[styles.welCome,{width: Platform.OS == "ios" ? "90%" : "100%"}]} ellipsizeMode="tail" numberOfLines={1}>Welcome, {loggedInUserName || "User"}</Text>
        <Text style={styles.lastLog}> Last Login : {diff}</Text>

        </View>
        </View>
        <View style={styles.topRow2}>
        <Text style={styles.credits}>Available Credits : {credits || "0"}</Text>
        <ThemeBtn btnTitle={"Buy Credits"} onPress={()=>router.push("/plansScreen")}/>
        </View>
          </>
        }
      </View>
      <Animated.ScrollView entering={FadeInDown.duration(500)}style={styles.prfBg} contentContainerStyle={{paddingBottom:50,paddingTop:20}} >
       
        <TouchableOpacity onPress={()=>router.push("/personalInfo")} style={styles.prfBtn}>
          <View style={styles.right}>
        <FontAwesome name="pencil" size={24}  color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Personal Information</Text>
          </View>
        </TouchableOpacity>
        {
          loggedInUserType == "30" &&
          <>
        <TouchableOpacity  style={styles.prfBtn} onPress={()=>router.push("/instituteInfo")} >
          <View style={styles.right}>
          <FontAwesome name="institution" size={24}  color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Institute Information</Text>
          </View>
        </TouchableOpacity>
        {/* <TouchableOpacity  style={styles.prfBtn} onPress={()=>router.push("/instiPhoto")}>
          <View style={styles.right}>
          <Feather name="user" size={24} color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Institute Logo</Text>
          </View>
        </TouchableOpacity> */}
          </>
        }
        {
          loggedInUserType == "20" &&
        <TouchableOpacity  style={styles.prfBtn} onPress={()=>router.push('/socialPrf')}>
          <View style={styles.right}>
          <FontAwesome name="volume-down" size={24}  color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Social Profiles</Text>
          </View>
        </TouchableOpacity>

        }
        <TouchableOpacity  style={styles.prfBtn} onPress={()=>router.push('/languages')}>
          <View style={styles.right}>
          <FontAwesome name="volume-down" size={24}  color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Languages you speak</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity  style={styles.prfBtn} onPress={()=>router.push("/exp")}>
          <View style={styles.right}>
          <FontAwesome5 name="book-open" size={24} color={Colors.red}  />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Qualification and Experience</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity  style={styles.prfBtn} onPress={()=>router.push("/gallery")}>
          <View style={styles.right}>
          <Entypo name="images" size={24} color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Gallery</Text>
          </View>
        </TouchableOpacity>
        {
          loggedInUserId == "6" &&
        <TouchableOpacity style={styles.prfBtn} onPress={deleteAccount}>
          <View style={styles.right}>
         <FontAwesome5 name="user-slash" size={20}  color={Colors.red} />
          </View>
          <View style={styles.left}>
            <Text style={styles.btnTitle}>Delete Account</Text>
          </View>
        </TouchableOpacity>

        }
        
          <TouchableOpacity  onPress={logout} style={styles.prfBtn}>
          <View style={styles.right}>
           <Ionicons name="log-out" size={28} color={Colors.red} />
          </View>
          <View style={styles.left}>
          <Text style={[styles.btnTitle, { color: "red" }]}>Sign Out</Text>
          </View>
        </TouchableOpacity>
      </Animated.ScrollView>
      {imageModal}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
   modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
    upIcon: {
    backgroundColor: "#e29d9d67",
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
    backgroundColor: Colors.red,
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
  btn:{
    padding:10,
    width:"40%",
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:"lightgray",
    borderRadius:10
  },
  btnText:{
    fontWeight:600,
    fontSize:14,
    color:'black'
  },
   modalText: {
    textAlign: "center",
    marginVertical: 10,
    color: "#6C7278",
  },
   modalText1: {
    textAlign: "center",
    marginVertical: 10,
    fontWeight:600,
    fontSize:18,
    color: Colors.bg,
  },
  modalContent: {
    backgroundColor: "#fff",
    // justifyContent:'center',
    // alignItems:'center',
    padding: 40,
    borderRadius: 30,
    width: "90%",
    height: "auto",
  },
  bgMain: {
    backgroundColor: "#fafafd",
    flex: 1,
    paddingTop:Platform.OS == "ios" ? -30 :0,
  },
  btnTitle: {
    color: "black",
    fontWeight: 500,
    fontSize: 16,
  },
  add: {
     color:Colors.bg,
    fontWeight: 500,
    fontSize: 16,
  },
  right: {
    flexDirection: "row",
    gap: 15,
    alignItems: "center",
    width:'10%',
    justifyContent:'center'
  },
  left: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginLeft:10
  },
  prfBtn: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 10,
    margin: 5,
    marginHorizontal: 20,
    flexDirection: "row",
    justifyContent: "flex-start",
    gap:10,
    shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: "#e2e2e2",
  },
  prfBg: {
    backgroundColor: "#fafafd",
    flex: 1,
  },
  name: {
    color: "black",
    fontSize: 20,
    fontWeight: "bold",
  },
  nameView: {
    gap: 30,
    flexDirection:'row',
    alignItems:'center',
    
  },
  role: {
    color: Colors.bg,
    fontSize: 13,
    fontWeight: 600,
    textAlign:"center"
  },
  numPercent: {
    backgroundColor: "#fff",
    position: "absolute",
    left: -10,
    bottom: 0,
    color: "#000",
    fontSize: 10,
    paddingHorizontal: 10,
    borderColor: "grey",
    borderWidth: 0.5,
    fontWeight: "bold",
  },
  welCome:{
    color:'#000',
    fontSize:20,
    fontWeight:800
  },
  lastLog:{
    color:'gray',
    fontSize:14,
    fontWeight:500
  },
  credits:{
    color:'#000',
    fontSize:16,
    fontWeight:600,
    textAlign:'center'
  },
  topRow:{
    flexDirection:'row',
    justifyContent:'flex-start',
    alignItems:'center',
    gap:20,
    marginVertical:10
  },
  topRow2:{
    justifyContent:'flex-start',
    alignItems:'center',
    marginVertical:10
  },
  topPart: {
    backgroundColor: "#fff",
    paddingVertical: 10,
    // height: 100,
    padding:20,
    marginHorizontal:20,
    // marginVertical:20,
    borderRadius:10,
    // borderBottomWidth: 0.4,
    // borderBottomColor: "grey",
    // shadowColor: "grey",
    // shadowOffset: { width: 0, height: 5 },
    // shadowOpacity: 0.5,
    // shadowRadius: 2,
    // elevation: 5,
    shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: "#e2e2e2",
  },

  imgBg: {
    borderRadius: 400,
    padding: 7,
    borderTopWidth: 2, // Top border width
    borderRightWidth: 2, // Right border width
    borderBottomWidth: 2, // Bottom border width
    borderLeftWidth: 2, // Left border width
    // borderTopColor: "lightgrey", // Top border in red
    // borderRightColor: "lightgrey", // Right border in green
    // borderBottomColor: "lightgrey", // Bottom border in blue
    borderColor: Colors.bg, // Left border in blue
    transform: [{ rotate: "-45deg" }],
  },
  rightTop: {
    flexDirection: "column",
    // justifyContent: "space-between",
    // alignItems: "center",
    gap: 10,
    paddingHorizontal: 30,
    paddingVertical:20,
    backgroundColor:'#fff',
    shadowColor: "lightgray",
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
    elevation: 2,
    borderWidth: 0.5,
    borderColor: "#e2e2e2",
  },
  leftTop: {
    width: "20%",
    alignItems: "center",
    justifyContent: "center",
  },
  img: {
    borderRadius: 50,
    height: 100,
    width: 100,
    transform: "rotate(45deg)",
  },
});

export default Profile;
