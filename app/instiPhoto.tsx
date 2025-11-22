import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, EvilIcons, Feather, FontAwesome6, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import { useNavigation } from '@react-navigation/native'
import * as ImagePicker from 'expo-image-picker';
import ThemeBtn from '@/constants/ThemeBtn'
import { Image } from 'expo-image'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'
import Toast from 'react-native-toast-message'

const instiPhoto = () => {

  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };

  const [file,setFile] = useState(null)
  const [logoUploading,setLogoUploading] = useState(false)
  const [frmError,setFrmError] = useState({
    logo:false,
    err:false
  })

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
  

  let handleLogoUpload=async()=>{
    try {
      if(!file){
        setFrmError((prev)=>({...prev,logo:true}))
        return;
      }

      setLogoUploading(true)
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userId = await AsyncStorage.getItem("logged_in_user_id");
       formdata.append('token',userTok)
         if (file) {

        formdata.append("file_name", {
          uri: file.uri,
          name: file.name || "profile.jpg",
          type: file.mimeType || "image/jpeg", // or imageFile.type
        });
      }
      console.log(formdata)
      const response = await apiInstance.post(`upload-image/${userId}/3`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response.data)
      if (response.data.status) {
        showToast(response.data.message)
        goBack();
      }
    } catch (error) {
      console.log(error)
      showErrToast("There was some error uploading the logo.")
    }
    finally{
      setLogoUploading(false)
    }
  }

  const pickImage = async () => {

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    quality: 1,
  });

  if (!result.canceled) {
    setFrmError((prev)=>({...prev,logo:false,err:false}))
    setFile(result.assets[0]);
  }
};

  return (
    <View style={styles.bgMain}>
        <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Institute Logo</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>
      <ScrollView style={{margin:20}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Manage Institute Logo</Text>
        </View>
      <Text style={styles.subText}>
    Photos should be up to 2MB in size and at least 100px wide. Supported image types includes .jpg OR .png
      </Text>
      {
        file ?
        <View style={{justifyContent:"center",alignItems:"center",marginTop:20}}>
          <Image source={{uri:file.uri}} style={{width:100,height:100,borderRadius:10}}/>
          <TouchableOpacity onPress={()=>setFile(null)} style={{backgroundColor:"#fff",padding:10,borderRadius:60,top:-20}} o>
          <Entypo name="cross" size={28} color={Colors.red} />
          </TouchableOpacity>
        </View>
        :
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
      }

{
  frmError.logo && <Text style={Colors.errText}>Select logo from gallery.</Text>
}
{
  frmError.err && <Text style={Colors.errText}>There was some error uploading the logo.</Text>
}

                <ThemeBtn btnTitle='Upload' onPress={handleLogoUpload} loadingBtn={logoUploading}/>
      </ScrollView>
    </View>
  )
}

export default instiPhoto

const styles=StyleSheet.create({
  bgMain:{
    backgroundColor:"#fafafd",
    flex:1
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
  pageName: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.red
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
    fontSize: 14,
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