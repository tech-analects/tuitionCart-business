import { Colors } from '@/constants/Colors'
import { Feather } from '@expo/vector-icons'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react'
import { ActivityIndicator, Dimensions, FlatList, Keyboard, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import apiInstance from './interceptors';
import { Image } from 'expo-image';
import { UserContext } from './UserContext';
import AutoHeightWebView from "react-native-autoheight-webview";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import RenderHTML from 'react-native-render-html';
import Toast from 'react-native-toast-message';

let {width, height} =  Dimensions.get('screen');

function ticketDetails() {


    const navigation = useNavigation();
    const goBack = () => {
        navigation.goBack();
    };

    let {loggedInUserType} = useContext(UserContext);

    let local = useLocalSearchParams();
    let id = local.id;

    const [ticketDetails, setTicketDetails] = useState(null);
    const [ticketDetialsLoading, setTicketDetailsLoading] = useState(null);

    const getTicketsDetails = async () => {
        try {
            setTicketDetailsLoading(true);
            let formdata = new FormData();
            const userTok = await AsyncStorage.getItem("logged_in_user_token");
            formdata.append("token", userTok);
            console.log(formdata)
            const response = await apiInstance.post(`tickets/view/${id}`, formdata, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (response.data.status) {
                console.log(response)
                setTicketDetails(response.data.data);
                // setTickets(response.data.data);
            }

        } catch (error) {
            console.log(error)
        }
        finally {
            setTicketDetailsLoading(false);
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

    const sendMessage = async () => {
        try {
            setSendingMessage(true);
            let formdata = new FormData();
            const userTok = await AsyncStorage.getItem("logged_in_user_token");
            formdata.append("token", userTok);
            formdata.append("ticket_id", id);
            formdata.append("comment", input);
            console.log(formdata)
            const response = await apiInstance.post(`store-comment-on-ticket`, formdata, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            if (response.data.status) {
                console.log(response)
                
                showToast(response.data.message)
                setInput('')
                getTicketsDetails();
                // setTickets(response.data.data);
              }
              
            } catch (error) {
              console.log(error)
              showErrToast(error.message || "Cound't send the Comment, Try again later.")
        }
        finally {
            setSendingMessage(false);
        }
    }

    useEffect(()=>{
        if(id){
            getTicketsDetails();
        }
    },[]);
    const [input, setInput] = useState("");
  const [sendingMessage, setSendingMessage] = useState(false);

   const renderItem = ({ item }) => {
  const isUser = item.posted_user_type == loggedInUserType;
  console.log(isUser)


  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: !isUser ? "flex-end" : "flex-start",
        marginVertical: 6,
        // width:width*0.9,
        paddingHorizontal: 10,
      }}
    >
      <View
        style={[
          {
            backgroundColor: !isUser ? "#ce0e0e" : "#ce0e0e25",
            padding: 10,
            borderRadius: 10,
            maxWidth: "100%",
          },
         
        ]}
      >
        {/* <AutoHeightWebView
          style={{
            width: "300",
            backgroundColor: "transparent",
          }}
          customStyle={`
            body {
              padding: 0;
              width: 200%;
              margin: 0;
              background-color: transparent;
              overflow: hidden !important;
            }
            ::-webkit-scrollbar { display: none; }
          `}
          source={{ html: item.comment }}
          scalesPageToFit={false}
          scrollEnabled={false}
        /> */}
        <RenderHTML
          // contentWidth={layout.width - 40}
        source={{ html: item.comment }}
        />

        
      </View>
    </View>
  );
};


    return (
        <View style={styles.bgMain}>
            <View style={styles.topPart}>
                <Feather name="arrow-left" size={24}
                    color={Colors.red}
                    onPress={goBack}
                />
                <Text style={styles.pageName}>My Tickets</Text>
                <View>
                    {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
                </View>
            </View>
           {/* <ScrollView> */}
           {/* <KeyboardAwareScrollView 
contentContainerStyle={{ paddingHorizontal: 10,paddingBottom:50,position:'relative' }}
// enableOnAndroid
extraScrollHeight={20}
>
 */}
 <KeyboardAwareScrollView
  enableOnAndroid
  extraScrollHeight={50}
  contentContainerStyle={{
    flex:1,
    paddingHorizontal: 10,
    paddingBottom: 100, // space for bottom bar
  }}
>

         
             <View style={{padding:10,backgroundColor:"#fff",margin:10,borderRadius:10,shadowColor: "lightgrey",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.85,
        shadowRadius: 2,
        elevation: 5,}}>
                      <Text style={styles.heading}>{ticketDetails?.subject}</Text>
                <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Ticker Id</Text>
                      <TextInput
                      value={`TC00${ticketDetails?.id}`}
                        placeholderTextColor="gray"
                        style={Colors.inputbox}
                        editable={false}
                      />
                    </View>
                <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Subject</Text>
                      <TextInput
                      value={ticketDetails?.subject}
                        placeholderTextColor="gray"
                        style={Colors.inputbox}
                        editable={false}
                      />
                    </View>
                <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Description</Text>
                      <TextInput
                      value={ticketDetails?.description}
                      multiline={true}
                      numberOfLines={4}
                        placeholderTextColor="gray"
                        style={[Colors.inputbox,{height:100,textAlignVertical:"top",fontSize:14}]}
                        editable={false}
                      />
                    </View>
                    {
                        ticketDetails?.url != null && ticketDetails?.url != "" && (
                <View style={Colors.feild}>
                      <Text style={Colors.inputlable}>Attachments</Text>
                        <Image
                          source={{uri: `https://www.tuitioncart.com/test/${ticketDetails?.url}`}}
                          style={{width:100,height:100,borderRadius:10,marginHorizontal:10}}
                            contentFit="cover"
                            transition={1000}
                        />
                    </View>)
                    }
            </View>
            <View style={{padding:10,backgroundColor:"#fff",margin:10,borderRadius:10,shadowColor: "lightgrey",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.85,
        shadowRadius: 2,
        elevation: 5,}}>
                        <Text style={styles.heading}>Conversation history</Text>
                         <FlatList
        //   ref={flatListRef}
          data={ticketDetails?.comments}
          keyExtractor={(item,index) => index}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 10, paddingBottom: 60 }} // leave space for input
          ListEmptyComponent={
                    <Text style={styles.emptyText}>No Conversation available</Text>
                  }
        />
        </View>
          <View style={[styles.inputContainer]}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholderTextColor={"grey"}
            returnKeyType="send"           // 👈 changes keyboard button text to SEND
  blurOnSubmit={false}  
          placeholder="Type a message..."
           onSubmitEditing={()=>{
                Keyboard.dismiss();
                sendMessage();
              }}
        />
        <TouchableOpacity
          style={[styles.sendButton, { opacity: !input || sendingMessage ? 0.5 : 1 }]}
          onPress={sendMessage}
          disabled={!input || sendingMessage}
        >
          {sendingMessage ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Send</Text>
)}
        </TouchableOpacity>
      </View>
           {/* </ScrollView> */}
             </KeyboardAwareScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    bgMain: {
        backgroundColor: "#fafafd",
        flex: 1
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
    heading:{
        fontSize:18,
        fontWeight:"bold",
        marginBottom:10,
        borderBottomColor:"#e2e2e2",
        borderBottomWidth:0.5,
        paddingBottom:5
    },
    userView: {
    // backgroundColor: "red", // Blue for user
    alignSelf: "flex-end",
    // flexDirection:'row',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    gap: 5
  },
  botView: {
    // backgroundColor: "yellow", // Blue for user
    alignSelf: "flex-start",
    // flexDirection:'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 5
  },
   messageContainer: {
    padding: 10,
    marginVertical: 5,
    borderRadius: 10,
    maxWidth: "80%",
  },
  userMessage: {
    backgroundColor: Colors.bg, // Blue for user
    alignSelf: "flex-end",
  },
   botMessage: {
    backgroundColor: "#004b8825", // Red for bot
    alignSelf: "flex-start",
  },
  messageText: {
    color: "#fff", // Default white text (user will be fine too)
  },
    emptyText: {
    textAlign: "center",
    color: "#6C7278",
    marginTop: 20,
    fontStyle: "italic",
  },
  //  inputContainer: {
  //   flexDirection: "row",
  //   padding: 10,
  //   position:'fixed',
  //   bottom:0,
  //   right:10,
  //   borderTopWidth: 1,
  //   borderColor: "#ccc",
  //   alignItems: "center",
  //   // backgroundColor:'red',
  //   // paddingBottom: 30
  // },
  inputContainer: {
  flexDirection: "row",
  padding: 10,
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  backgroundColor: "#fff",
  borderTopWidth: 1,
  borderColor: "#ccc",
  alignItems: "center",
  paddingBottom: Platform.OS === "ios" ? 50 : 30, // iOS safe area
},

   sendButton: {
    backgroundColor: Colors.red,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
  },
   input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
  },
})

export default ticketDetails
