import { Text } from "react-native";

export const Colors = {
  // bg:"#0069cb57",
  bg:"#004B88",
  red:'#EC2127',
  bgSec: "#FF7401",
  inputbox: {
    borderWidth: 1,
    height: 50,
    marginTop: 1,
    paddingVertical: 10,
    fontSize: 16,
    borderRadius: 8,
    paddingLeft: 10,
    paddingRight: 10,
    borderColor: "#E8E7ED",
    backgroundColor: "#fff",
    width: "100%",
    color: "black",
  },
  inputlable: {
    color: "#6C7278",
    fontSize: 14,
    // fontWeight: '500',
    marginTop: 10,
    marginBottom: 5,
  },
  themeBtn: {
    backgroundColor: "#fff",
    padding: 10,
    alignItems: "center",
    borderWidth:2,
    borderColor:'#EC2127',
    // marginTop: 10,
    borderRadius: 5,
  },
  themeBtnTxt: {
    color: "red",
  },
  errText: {
    color: "red",
    fontWeight:600,
    fontSize:12,
    marginBottom:10,
  },
   mainTitle: {
    color: '#000',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: 'gray',
    fontSize: 16,
    marginTop: 8,
  },
  feild:{
    marginVertical:5,
  }
};


export const CustomText = ({ children, style, ...props }) => {
  return (
    <Text {...props} style={[{ fontFamily: "Roboto", color: "#000000ff" }, style]}>
      {children}
    </Text>
  );
};


