import { View, Text } from 'react-native'
import React, { Children, createContext, useEffect, useState } from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage";
import apiInstance from './interceptors';

export const UserContext = createContext();

const UserProvider = ({ children }) => {


    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loggedInUserType, setLoggedInUserType] = useState();
    const [loggedInUserName, setLoggedInUserName] = useState("");
    const [loggedInUserId, setLoggedInUserId] = useState("");
    const [seeYourProdileURL, setSeeYourProdileURL] = useState("");
    const [isChecking, setIsChecking] = useState(true);


    useEffect(() => {
        const fetchUserId = async () => {
            try {

                setIsChecking(true);
                const userTok = await AsyncStorage.getItem("logged_in_user_token");
                const userName = await AsyncStorage.getItem("logged_in_user_name");
                const userId = await AsyncStorage.getItem("logged_in_user_id");
                const userType = await AsyncStorage.getItem("logged_in_user_type");
                if (userTok) {
                    console.log("thisis token yes",userTok,userType)
                    setIsLoggedIn(true);
                    setLoggedInUserName(userName)
                    setLoggedInUserId(userId)
                    setLoggedInUserType(userType)
                } else {
                    console.log("thisis token no",userTok)
                    setIsLoggedIn(false);
                }
            } catch (error) {
                setIsLoggedIn(false);
            } finally {
                setIsChecking(false);
            }
        };
        fetchUserId();
        console.log("fetching userr token")
    }, []);

    const logout = async () => {
    try {
      let formData = new FormData();
      const token = await AsyncStorage.getItem("logged_in_user_token");
      const idUser = await AsyncStorage.getItem("logged_in_user_id");
      formData.append("token", token);
      console.log(formData,idUser)
       const response = await apiInstance.post(`logout/${idUser}`, formData, {
         headers: { "Content-Type": "multipart/form-data" },
       });
       console.log(response.data)
      if (response.data.status) {
      // router.replace("/(auth)/login");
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
      const keys = await AsyncStorage.getAllKeys();
      console.log("Remaining Keys After Logout:", keys);
      }
    } catch (error) {
      console.error("Failed to clear AsyncStorage on logout:", error);
    } finally {
    //   setCheckTokenTrigger((prev) => !prev);
    }
  };


    return (
        <UserContext.Provider value={{logout,seeYourProdileURL,loggedInUserId,setSeeYourProdileURL, setLoggedInUserType,loggedInUserType,isLoggedIn, setIsLoggedIn,isChecking,setLoggedInUserName,loggedInUserName }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider