
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, ImageBackground, BackHandler } from 'react-native';

import firebase from "../Config";

const auth=firebase.auth();

export default function SignUp(props) {

  var email,password,confirmpassword;

  return (
    <ImageBackground
      source={require("../assets/background.jpg")}
      style={styles.container}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>

          <View style={styles.header}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Join us and create your personal account
            </Text>
          </View>

          <View style={styles.form}>

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              placeholder="Email@site.com"
              placeholderTextColor="#94A3B8"
              style={styles.inputStyle}
              inputMode="email"
              onChangeText={(txt)=>{email=txt;}}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="Enter your password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={true}
              style={styles.inputStyle}
              onChangeText={(txt)=>{password=txt;}}
            />

            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              placeholder="Confirm your password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={true}
              style={styles.inputStyle}
              onChangeText={(txt)=>{confirmpassword=txt;}}
            />

            <View style={styles.buttonContainer}>
              <View style={styles.signupButton}>
                <Button
                  title="Signup"
                  color={"#FFFFFF"}
                  onPress={()=>{
                    if (password!=confirmpassword){
                      alert("password non conforme!")
                    }else{
                      auth.createUserWithEmailAndPassword(email,password)
                        .then(()=>{
                          const UserID=auth.currentUser.uid
                          props.navigation.replace("Home",{UserID:UserID})
                        })
                        .catch((err)=>{alert(err)});
                    }
                  }}
                />
              </View>

              <View style={styles.backButton}>
                <Button
                  title="Back"
                  color={"#243B60"}
                  onPress={()=>{props.navigation.goBack();}}
                />
              </View>
            </View>

          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Create your new account
            </Text>
          </View>

        </View>
      </View>

      <StatusBar style="light" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  backgroundImage: {
    opacity: 0.35,
  },

  overlay: {
    flex: 1,
    width: "100%",
    backgroundColor: "rgba(16,29,54,0.65)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    elevation: 8,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    borderWidth: 1,
    borderColor: "#E5EAF2",
  },

  header: {
    alignItems: "center",
    marginBottom: 28,
    backgroundColor: "#101D36",
    padding: 22,
    borderRadius: 18,
    marginHorizontal: -24,
    marginTop: -24,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 13,
    color: "#B8C5D9",
    marginTop: 9,
    textAlign: "center",
  },

  form: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#263B5D",
    marginBottom: 8,
    marginTop: 5,
  },

  inputStyle: {
    width: "100%",
    height: 52,
    borderWidth: 1,
    borderColor: "#D6DFEB",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 17,
    fontSize: 14,
    color: "#101D36",
    backgroundColor: "#F7F9FC",
  },

  buttonContainer: {
    marginTop: 8,
    gap: 12,
  },

  signupButton: {
    backgroundColor: "#243B60",
    borderRadius: 12,
    overflow: "hidden",
    paddingVertical: 4,
  },

  backButton: {
    backgroundColor: "#E8EDF6",
    borderRadius: 12,
    overflow: "hidden",
    paddingVertical: 4,
  },

  footer: {
    alignItems: "center",
    marginTop: 22,
    paddingTop: 17,
    borderTopWidth: 1,
    borderTopColor: "#E5EAF2",
  },

  footerText: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "500",
  },

});
