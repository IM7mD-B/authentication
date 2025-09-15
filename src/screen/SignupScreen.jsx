import { Image, StyleSheet, Text, View, TextInput, ImageBackground, Touchable, TouchableOpacity } from 'react-native'
import React from 'react'
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import App from './../../App';
import { useNavigation } from '@react-navigation/native';
const SignupScreen = () => {
  const navigation = useNavigation();

  const handleRegister = () => {
    navigation.navigate("Signup");
  }
  return (
    <View style={styles.container}>
      <View style={styles.topimageContainer}>
        <Image
          source={require("../assets/topVector.png")}
          style={styles.topImage}
        />
      </View>

      <View>
        <Text style={styles.createAccountText}>Create account</Text>
      </View>
      <View style={styles.inputContainer}>
        <FontAwesome
          name={"user"}
          size={24}
          color={"#9A9A9A"}
          style={styles.inputIcon}
        />
        <TextInput style={styles.textInput} placeholder='Username' />
      </View>
      <View style={styles.inputContainer}>
        <Fontisto
          name={"locked"}
          size={24}
          color={"#9A9A9A"}
          style={styles.inputIcon}
        />
        <TextInput style={styles.textInput} placeholder='Password' secureTextEntry />
      </View>
      <View style={styles.inputContainer}>
        <Feather
          name={"mail"}
          size={24}
          color={"#9A9A9A"}
          style={styles.inputIcon}
        />
        <TextInput style={styles.textInput} placeholder='Email' />
      </View>
      <View style={styles.inputContainer}>
        <FontAwesome
          name={"mobile"}
          size={35}
          color={"#9A9A9A"}
          style={styles.inputIcon}
        />
        <TextInput style={styles.textInput} placeholder='Mobile' />
      </View>
      <View style={styles.signINButtonContainer}>
        <Text style={styles.signIn}>Sign in</Text>
        <LinearGradient
          colors={['#F97794', '#623AA2',]}
          style={styles.linearGradient}>
          <AntDesign name={"arrowright"} size={25} color={"white"} style={styles.inputIcon} />
        </LinearGradient>
      </View>
      <View style={styles.footerContainer}>
        <TouchableOpacity onPress={handleRegister}>
          <Text style={styles.footerText}>
            Or create account using social media
          </Text>
          <View style={styles.socialMediaContainer}>
            <Entypo name={"facebook-with-circle"} size={30} color={"blue"} style={styles.socialIcon} />
            <Entypo name={"twitter-with-circle"} size={30} color={"#1DA1F2"} style={styles.socialIcon} />
            <AntDesign name={"google"} size={30} color={"#ebcb72ff"} style={styles.socialIcon} />
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.leftVectorContainer}>
        <ImageBackground
          source={require("../assets/leftVector.png")}
          style={styles.leftImageImage}
        />
      </View>
    </View>
  );
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F5",
    flex: 1,
    position: "relative",
  },
  topimageContainer: {
    height: 50,
  },
  topImage: {
    width: "100%",
    height: 120,
  },
  createAccountText: {
    fontSize: 30,
    textAlign: "center",
    color: "#262626",
    marginBottom: 20,
    fontWeight: "bold",
    marginTop:70
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    borderRadius: 20,
    marginHorizontal: 40,
    elevation: 10,
    marginVertical: 10,
    alignItems: "center",
    height: 50,
  },
  inputIcon: {
    marginLeft: 15,
    marginRight: 5,
  },
  textInput: {
    flex: 1,
  },
  forgotPasswordText: {
    color: "#BEBEBE",
    textAlign: "right",
    width: "90%",
    fontSize: 15,
  },
  signINButtonContainer: {
    flexDirection: "row",
    marginTop: 30,
    justifyContent: "flex-end",
    width: "90%"
  },
  signIn: {
    color: "#262626",
    fontSize: 25,
    fontWeight: "bold"

  },
  linearGradient: {
    height: 34,
    width: 56,
    borderRadius: 17,
    alignItems: 1,
    justifyContent: "center",
    marginHorizontal: 10,
  },
  
  leftVectorContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
  },
  leftImageImage: {
    height: 255,
    width: 160,
  },
  footerText: {
    color: "#262626",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
  footerContainer:{
    marginTop:1,
  },
  socialMediaContainer: {
    display:"flex",
    flexDirection:"row",
    justifyContent:"center",

  },
  socialIcon: {
    backgroundColor:"white",
    elevation:10,
    margin:10,
    padding:6,
    borderRadius:50

  }

});