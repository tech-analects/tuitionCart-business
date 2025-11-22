import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, Modal, TextInput, ActivityIndicator, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import { useNavigation } from '@react-navigation/native'
import ThemeBtn from '@/constants/ThemeBtn'
import { Dropdown } from 'react-native-element-dropdown'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'
import Toast from 'react-native-toast-message'

const myLanguages = () => {

  const [langs, setLangs] = useState([
    { id: "1", langName: "English" },
    { id: "2", langName: "Hindi" },
  ]);

  

  const navigation = useNavigation();
  const goBack = () => {
    navigation.goBack();
  };

  const [languagesModal, setLanguagesModal] = useState(false);

  const profArr = [
    {
      label: 'Mother Tongue (Native)', value: "Mother Tongue (Native)"
    },
    {
      label: 'Proficient', value: 'Proficient'
    },
    {
      label: 'Basic', value: 'Basic'
    }
  ]


  const [languages, setLanguages] = useState([]);
  const [languagesLoading, setLanguagesLoading] = useState(false);
  const [addlanguagesLoading, setAddlanguagesLoading] = useState(false);
  const [languageToDelete, setLanguageToDelete] = useState(null);
  const [languageToDeleting, setLanguageToDeleting] = useState(false);
  const [langName, setLangName] = useState("");
  const [prof, setProf] = useState('');

  const getLanguages = async () => {
    try {
      setLanguagesLoading(true);
      let formdata = new FormData();
      const userTok = await AsyncStorage.getItem("logged_in_user_token");
      formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post("user/languages", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
        console.log(response)
        setLanguages(response.data.data);
      }

    } catch (error) {
      console.log(error)
    }
    finally {
      setLanguagesLoading(false);
    }
  }

  const confirmDelete = () => {
  return new Promise((resolve) => {
    Alert.alert(
      "Alert",
      "Do you really want to delete this language?",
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

  const deleteLanguage = async (id) => {
    try {
       const isConfirmed = await confirmDelete();
    if (!isConfirmed) return; // user cancelled
      setLanguageToDeleting(true);
      let formdata = new FormData();
      const userTok = await AsyncStorage.getItem("logged_in_user_token");
        const userId = await AsyncStorage.getItem("logged_in_user_id");
      formdata.append("token", userTok);
      formdata.append("user_id", userId);
      console.log(formdata)
      const response = await apiInstance.post(`user/delete-languages/${id}`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
        console.log(response)
        getLanguages();
        showToast("Language deleted successfully");
      }

    } catch (error) {
      console.log(error)
      showErrToast("Failed to delete Language. Please try again.");
    }
    finally {
      // setLanguagesLoading(false);
      setLanguageToDeleting(false);
    }
  }

    const storeLanguage = async() => {
    try {
      if(!langName){
        setFrmError((prev)=>({...prev,lang:true}));
        return;
      }
      if(!prof){
        setFrmError((prev)=>({...prev,prof:true}));
        return;
      }
      setAddlanguagesLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
        formdata.append("token", userTok);
        formdata.append("language", langName);
        formdata.append("level", prof);
      console.log(formdata)
      const response = await apiInstance.post("user/store-languages", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      console.log(response)
      if (response.data.status) {
      // setLanguages(response.data.data);
      setLanguagesModal(false);
      setLangName("");
      setProf("")
      showToast("Language added successfully");
      getLanguages();
      }else{
        showErrToast(response.data.message || "Failed to add Language. Please try again.");
          setFrmError((prev)=>({...prev,alreadyExist:true}));
      }

    } catch (error) {
      console.log(error)
      showErrToast("Failed to add Course. Please try again.");
    }
    finally{
      setAddlanguagesLoading(false);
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


  useEffect(() => {
    getLanguages();
  }, []);

  const [frmError, setFrmError] = useState({
    lang: false,
    prof: false,
    alreadyExist: false,
  });




  const LanguagesModal = (
    <Modal
      visible={languagesModal}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setLanguagesModal(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: "lightgray" }}>
            <Text style={{ fontSize: 18, color: Colors.red, fontWeight: 600 }}>Add New Language</Text>
            <Entypo name="cross" size={24} color={Colors.red} onPress={() => setLanguagesModal(false)} />
          </View>

          {/* Feedback Input */}
          <View style={Colors.feild}>
            <Text style={Colors.inputlable}>Language</Text>
            <TextInput
              placeholder='Enter Language'
              placeholderTextColor="gray"
              style={Colors.inputbox}
              value={langName}
              onChangeText={(text) => {setLangName(text);setFrmError((prev)=>({...prev,lang:false,alreadyExist:false}));}}
            />
            {frmError.lang && <Text style={Colors.errText}>Please enter language</Text>}
          </View>
          <View style={Colors.feild}>
            <Text style={Colors.inputlable}>Proficiency Level</Text>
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
                placeholder="Select Proficiency"
                data={profArr}
                search
                maxHeight={300}
                labelField="label"
                valueField="value"
                // placeholder={!isFocus ? "Select item" : "..."}
                searchPlaceholder="Search..."
                placeholderStyle={{ color: "grey" }}
                value={prof}
                // onFocus={() => setIsFocus(true)}
                // onBlur={() => setIsFocus(false)}
                onChange={(item) => {
                  // setSelectedCompany(item.value);
                  console.log(item.value)
                  setProf(item.value);
                  setFrmError((prev)=>({...prev,prof:false}));
                  // setIsFrmError(false);
                  // setFrmError((prevState) => ({ ...prevState, company: false }));
                }}
              />
            </View>
            {frmError.prof && <Text style={Colors.errText}>Please select proficiency level</Text>}
            {frmError.alreadyExist && <Text style={Colors.errText}>This language already added</Text>}
          </View>
          <ThemeBtn btnTitle={"Submit "} onPress={storeLanguage} loadingBtn={addlanguagesLoading}/>
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.bgMain}>
      <View style={styles.topPart}>
        <Feather name="arrow-left" size={24}
          color={Colors.red}
          onPress={goBack}
        />
        <Text style={styles.pageName}>Languages</Text>
        <View>
          {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
        </View>
      </View>
      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: "center" }}>
          <Text style={styles.headerTitle}>Manage Languages</Text>
          <Entypo name="squared-plus" size={24} color={Colors.red} onPress={() => setLanguagesModal(true)} />
        </View>
        <Text style={styles.subText}>
          Our thoughts are connected to the rest of the world by language. Add languages which you used.
        </Text>

        <View style={styles.tableHeader}>
          <Text style={[styles.headerText, { flex: 2 }]}>Languages</Text>
          <Text style={[styles.headerText, { flex: 3}]}>Proficiency</Text>
          <Text style={[styles.headerText, { flex: 1, textAlign: "center" }]}>
            Action
          </Text>
        </View>

{
          languagesLoading ? (
            <ActivityIndicator size="small" color={Colors.red} style={{ marginTop: 20 }} />
          ) : 
        <FlatList
          data={languages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 5 }}
          renderItem={({ item }) => (
            <View style={styles.rowCard}>
              <Text style={[styles.courseText, { flex: 2 }]}>{item.language}</Text>
              <Text style={[styles.levelText, { flex: 3 }]}>{item.level}</Text>
              {
                languageToDelete == item.id && languageToDeleting  ? (
                  <ActivityIndicator size="small" color={Colors.red} style={{marginRight:20}} />
                ) : (
              <TouchableOpacity
                style={[styles.actionBtn, { flex: 1 }]}
                onPress={() => {deleteLanguage(item.id);setLanguageToDelete(item.id)}}
              >
                <Ionicons name="trash-outline" size={20} color="#d62828" />
              </TouchableOpacity>
                )
              }
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No Languages available</Text>
          }
        />
}
      </View>
      {LanguagesModal}
    </View>
  )
}

export default myLanguages

const styles = StyleSheet.create({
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
    // height: "60%",
    justifyContent: 'center',
  },
  bgMain: {
    backgroundColor: "#fafafd",
    flex: 1
  },
  pageName: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.red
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
    color: "#000000",
  },
  levelText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#39393aff",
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
