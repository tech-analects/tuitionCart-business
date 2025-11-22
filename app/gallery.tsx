import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, FlatListComponent, ActivityIndicator, Modal } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, EvilIcons, Feather, FontAwesome6, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import { useNavigation } from '@react-navigation/native'
import * as ImagePicker from 'expo-image-picker';
import ThemeBtn from '@/constants/ThemeBtn'
import { Image } from 'expo-image'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'
import { BASE_URL } from '@/urlPath'
import Toast from 'react-native-toast-message'

const gallery = () => {

  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };

  const [file,setFile] = useState(null)

  const pickImage = async () => {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        // allowsMultipleSelection: true,   // ✅ enable multi-select
        quality: 1,
      });
    
      if (!result.canceled) {
        // result.assets is an array of selected images
        // setFrmError((prev)=>({...prev,photo:false}))
        setFile(result.assets[0]);  // store all images
      }
    };


const [images,setImages] = useState([]);
const [loading,setLoading] = useState(false);
const [imageModalOpen,setImageModalOpen] = useState(false);
const [isImageDeleting,setIsImageDeleting] = useState(false);
const [selectedImage,setSelectedImage] = useState(false);
const [uploadingGalleryImages,setUploadingGalleryImages] = useState(false);

const getGalleryImages=async()=>{
  try {
    setLoading(true)
    let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      formData.append("token", token);
       const response = await apiInstance.post(`user/fetch-gallery-images`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if(response.data.status){
        console.log(response)
        setImages(response.data.data)
      }

    
  } catch (error) {
    console.log(error)
  }
  finally{
    setLoading(false)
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

const handleGalleryImagesAdd=async()=>{
  try {
    setUploadingGalleryImages(true)
    let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const userId = await AsyncStorage.getItem("logged_in_user_id");
      formData.append("token", token);
        if (file) {

        formData.append("file_name", {
          uri: file.uri,
          name: file.name || "profile.jpg",
          type: file.mimeType || "image/jpeg", // or imageFile.type
        });
      }
      console.log(formData)
       const response = await apiInstance.post(`upload-image/${userId}/4`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response)
      if(response.data.status){
        getGalleryImages();
        showToast("Image has been added to gallery");
        setFile(null)
      }
      
    } catch (error) {
      console.log(error)
      showErrToast("Image has not been added to gallery")
  }
  finally{
    setUploadingGalleryImages(false)
  }
}

const deleteImage=async()=>{
  try {
    setIsImageDeleting(true)
    let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const userId = await AsyncStorage.getItem("logged_in_user_id");
      formData.append("token", token);
      console.log(selectedImage)
       const response = await apiInstance.post(`delete-image/${selectedImage.id}/${userId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if(response.data.status){
        console.log(response)
        getGalleryImages();
        showToast("Image has been deleted successfully")
        setSelectedImage(null);
        setImageModalOpen(false)
      }
      
    } catch (error) {
      console.log(error)
      showErrToast("Images has not been deleted successfully")
  }
  finally{
    setIsImageDeleting(false)
  }
}

useEffect(()=>{
  getGalleryImages();
},[])


 const imageModalGallery = (
    <Modal
      visible={imageModalOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setImageModalOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:20,paddingBottom:10,borderBottomWidth:1,borderBottomColor:"lightgray"}}>
            <Text style={{fontSize:18,color:Colors.red,fontWeight:600}}>Delete Image</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={()=>setImageModalOpen(false)}/>
          </View>
          {
            selectedImage &&
            <View style={{justifyContent:'center',alignItems:'center'}}>
              <Image  source={{ uri:`https://www.tuitioncart.com/test/${selectedImage.url}` }} style={{width:200,height:200,borderRadius:10}}/>
            </View>  
          }


        <ThemeBtn btnTitle='Delete' onPress={deleteImage} loadingBtn={isImageDeleting}/>
          
        </View>
      </View>
    </Modal>
  );


 const renderImage = ({ item }) => <GalleryImage item={item}  setImageModalOpen={setImageModalOpen} setSelectedImage={setSelectedImage}/>;

  return (
    <View style={styles.bgMain}>
        <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Gallery</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>

 

      <View style={{margin:20}}>
    <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:"center"}}>
    <Text style={styles.headerTitle}>Gallery Images</Text>
        </View>
      <Text style={styles.subText}>
    Photos should be up to 2MB in size and at least 100px wide. Supported image types includes .jpg OR .png
      </Text>
        <FlatList
                style={{paddingTop:20,paddingBottom:50}}
                data={images}
                numColumns={3}
                renderItem={renderImage}
                 ListEmptyComponent={
          <Text style={styles.emptyText}>No Images added to Gallery yet.</Text>
        }
                />
      {
        file 
        ?
        <View
  style={{
    flexDirection: "row",
    justifyContent:'center',
    flexWrap: "wrap",
    borderWidth: 1,
    borderColor: "lightgrey",
    borderRadius: 15,
    padding: 5,
  }}
>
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
        transition={1000}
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
        images.length < 6
        ?
        <>
      <TouchableOpacity onPress={pickImage} style={styles.upView}>
                  <View style={styles.upIcon}>
                   <Entypo name="image-inverted" size={30} color={Colors.red} />
                  </View>
                  <View style={styles.editBtn}>
                    <EvilIcons name="pencil" size={18} color="#fff" />
                    <Text style={styles.editText}>Upload</Text>
                  </View>
                  <Text style={styles.upText}>Upload Institute Images</Text>
                </TouchableOpacity>
                  <View style={{marginVertical:20}}>
                    <Text style={{fontSize:14,fontWeight:600}}>Gallery Photos Acceptance Guidelines</Text>
                    <View style={{flexDirection:'row',justifyContent:'flex-start',gap:5,alignItems:'center',marginTop:5}}>
                        <Entypo name="dot-single" size={24} color="gray" />
                    <Text style={{fontSize:13,fontWeight:400,color:'gray'}}>It must be a clear photo. No blur photos are allowed.</Text>

                    </View>
                    <View style={{flexDirection:'row',justifyContent:'flex-start',gap:5,alignItems:'center',marginTop:5}}>
                        <Entypo name="dot-single" size={24} color="gray" />
                    <Text style={{fontSize:13,fontWeight:400,color:'gray',width:"90%"}}>It must be an image of high quality. Unfocused photos are not acceptable.</Text>

                    </View>
                    <View style={{flexDirection:'row',justifyContent:'flex-start',gap:5,alignItems:'center',marginTop:5}}>
                        <Entypo name="dot-single" size={24} color="gray" />
                    <Text style={{fontSize:13,fontWeight:400,color:'gray'}}>Make sure your photo doesn't include any text or a phone number.</Text>

                    </View>
                </View>
        </>
                : null
      }


              
                {
                  file &&
                  <ThemeBtn btnTitle='Upload' onPress={handleGalleryImagesAdd} loadingBtn={uploadingGalleryImages}/>
                }

               
      </View>
      {imageModalGallery}
    </View>
  )
}

export default gallery


const GalleryImage = ({ item,setImageModalOpen,setSelectedImage }) => {
  const [loading, setLoading] = useState(true);

  return (
    <TouchableOpacity onPress={()=>{setImageModalOpen(true);setSelectedImage(item)}} style={{ width: "33%", aspectRatio: 1, margin: 2 }}>
      {loading && <ActivityIndicator color={Colors.red} style={{ position: 'absolute', alignSelf: 'center', top: '40%' }} />}
      <Image
        source={{ uri:`https://www.tuitioncart.com/test/${item.url}` }}
        style={{ width: "100%", height: "100%", borderRadius: 3 }}
        contentFit="cover"
        transition={1000}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
      />
    </TouchableOpacity>
  );
};


const styles=StyleSheet.create({
  modalContent: {
    backgroundColor: "#fff",
    // justifyContent:'center',
    // alignItems:'center',
    padding: 40,
    borderRadius: 30,
    width: "90%",
    height: "auto",
  },
   emptyText: {
    textAlign: "center",
    color: "#6C7278",
    marginTop: 50,
    fontStyle: "italic",

  },
   modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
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