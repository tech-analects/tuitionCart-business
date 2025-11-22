import { View, Text, ScrollView, StyleSheet, FlatList, TouchableOpacity, Platform, ActivityIndicator } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign, Entypo, Feather, Ionicons } from '@expo/vector-icons'
import { Colors } from '@/constants/Colors'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import apiInstance from './interceptors'
import { Image } from 'expo-image'

const profileRevs = () => {

   
     const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);

    const getMyReviews = async() => {
    try {
      setReviewsLoading(true);
      let formdata = new FormData();
       const userTok = await AsyncStorage.getItem("logged_in_user_token");
       const userType = await AsyncStorage.getItem("logged_in_user_type");
        formdata.append("token", userTok);
      console.log(formdata)
      const response = await apiInstance.post( userType == 10 ? `my-reviews` : `user-posted-reviews`, formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (response.data.status) {
      console.log(response)
      setReviews(response.data.data);
      }
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setReviewsLoading(false);
    }
  }


  useEffect(() => {
    getMyReviews();
  }, []);

    const router = useRouter();

    const goBack = () => {
        if (router.canGoBack()) {
            router.back(); // ✅ navigate back
        } else {
            console.log("No previous screen to go back to");
        }
    };

    return (
        <View style={styles.bgMain}>
            <View style={styles.topPart}>
                <Feather name="arrow-left" size={24}
                    color={Colors.red}
                    onPress={goBack}
                />
                <Text style={styles.pageName}>Profile Reviews</Text>
                <View>
                    {/* <Fontisto name="bell" size={22} color="#fff" onPress={goToNotifications} /> */}
                </View>
            </View>

            <View style={{ padding: 20 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: "center" }}>
                    <Text style={styles.headerTitle}>My Profile Reviews</Text>
                    {/* <Entypo name="squared-plus" size={24} color={Colors.red} /> */}
                </View>
                <Text style={styles.subText}>
                    Check all reviews on your profile.
                </Text>

{
                reviewsLoading ? (
                    <ActivityIndicator size="small" color={Colors.red} style={{ marginTop: 20 }} />
                ) : 
                <FlatList
                    data={reviews}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingHorizontal: 5 }}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <View style={styles.topRow}>
                                <View style={{flexDirection:'row',alignItems:'center',gap:10}}>
                                    <Image
                                    source={{ uri: `https://www.tuitioncart.com/test/${item.url}` }}
                                    style={{ width: 40, height: 40, borderRadius: 20 }}
                                />
                            <Text style={styles.revName}>{item.first_name + " " +item.last_name}</Text>
                                </View>
                            <Text style={styles.durText}>{item.created_at.split(" ")[0]}</Text>
                            </View>
                            <View style={styles.topRow2}>
                             {[...Array(Number(item.rating))].map((_, index) => (
                                 <AntDesign key={index} name="star" size={14} color="#e0bc1cff" />
                                ))}
                                </View>    
                            <View style={styles.topRow}>
                            <Text style={styles.revText}>{item.review}</Text>
                            </View>
                        </View>
                    )}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No Reviews available</Text>
                    }
                />
}
                

            </View>
        </View>
    )
}

export default profileRevs

const styles = StyleSheet.create({
    bgMain: {
        backgroundColor: "#fafafd",
        flex: 1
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
    card: {
        // flexDirection: "row",
        // alignItems: "center",
        // backgroundColor: "#fff",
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
    revName: {
        fontSize: 18,
        fontWeight: "600",
        color: "#001D34",
    },
    durText: {
        fontSize: 10,
        color: "gray",
        fontWeight: "400",
        textAlign:"justify"
    },
    revText: {
        fontSize: 13,
        color: "gray",
        fontWeight: "400",
        marginTop:10
    },
    topRow:{
        flexDirection:'row',
        justifyContent:'space-between',
        gap:10,
        alignItems:'center'
    },
    topRow2:{
        marginTop:5,
        flexDirection:'row',
        justifyContent:'flex-start',
        alignItems:'center'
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
    pageName: {
        fontSize: 20,
        fontWeight: "bold",
        color: Colors.red
    },
})