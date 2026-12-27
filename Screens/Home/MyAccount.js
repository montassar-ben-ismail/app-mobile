import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from "react-native";

import firebase from "../../Config";
const database = firebase.database();
const ref_All_Accounts = database.ref("AllAccounts");
const ref_All_Discussions=database.ref("All_Discussions");

export default function MyAccount(props) {
  const UserID = props.route.params.UserID;

  const [Nom, setNom] = useState("Anonyme");
  const [Pseudo, setPseudo] = useState("Anonyme");
  const [Numero, setNumero] = useState("not givenr");
  const [UrlImage, setUrlImage] = useState("");

  useEffect(() => {
    const ref_my_account = ref_All_Accounts.child(UserID);

    ref_my_account.on("value", (snapshot) => {
      const data = snapshot.val();
      console.log(data);
      if(data){
      setNom(data.Nom);
      setPseudo(data.Pseudo);
      setNumero(data.Numero);
      }
      
    });

    return () => {
      ref_my_account.off();
    };
  }, []);

  const pickImage = async () => {
    //prendre la permussion
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      alert("Permission required");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled) {
      const localUrl = result.assets[0].uri;
      setUrlImage(localUrl);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Account</Text>
        <Text style={styles.subtitle}>Manage your personal information</Text>
      </View>

      <TouchableOpacity
        style={styles.imageContainer}
        onPress={() => {
          pickImage();
        }}
      >
        <Image
          source={
            UrlImage == ""
              ? require("../../assets/profil.jpg")
              : { uri: UrlImage }
          }
          style={styles.image}
        />
      </TouchableOpacity>

      <View style={styles.form}>
        <Text style={styles.formTitle}>Personal Information</Text>

        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={styles.input}
          value={Nom}
          onChangeText={(txt) => {
            setNom(txt);
          }}
          placeholder="Enter your name"
          placeholderTextColor="#8493A8"
        />

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          value={Pseudo}
          onChangeText={(txt) => {
            setPseudo(txt);
          }}
          placeholder="Enter your username"
          placeholderTextColor="#8493A8"
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={Numero}
          onChangeText={(txt) => {
            setNumero(txt);
          }}
          placeholder="Enter your phone number"
          placeholderTextColor="#8493A8"
          keyboardType="phone-pad"
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={() => {
            const ref_one_account = ref_All_Accounts.child(UserID);
            ref_one_account
              .set({
                UserID,
                Nom,
                Pseudo,
                Numero,
              })
              .then(() => {
                alert("done");
              })
              .catch(() => {
                alert("problem");
              });
          }}
        >
          <Text style={styles.saveText}>Enregistrer</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actionsContainer}>
        <Text style={styles.actionsTitle}>Account Settings</Text>

        <TouchableOpacity
          style={styles.disconnectButton}
          onPress={() => {
            props.navigation.replace("Auth");
          }}
        >
          <Text style={styles.disconnectText}>Deconnect</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.deleteButton}          
          onPress={()=>{
            Alert.alert(
              "Supprimer le compte",
              "Cette action est irreversible. voulez vous supprimer votre compte?",
              [
                {text: "Annuler",style:"cancel"},
                {
                  text:"Supprimer",
                  style:"destructive",
                  onPress: async () =>{
                    try{
                      await ref_All_Accounts.child(UserID).remove()

                      const snapshoot= await ref_All_Discussions.once("value")
                      const suppressions=[]
                      snapshoot.forEach((discussion)=>{
                        const key=discussion.key
                        if(key.startsWith(UserID) || key.endsWith(UserID)){
                          suppressions.push(discussion.ref.remove())
                        }
                      })
                      //supp tous les discution de ce utilisateur
                      await Promise.all(suppressions)

                      //supp le compte dans firebase
                      await firebase.auth().currentUser.delete()
                      props.navigation.replace("Auth")
                    }catch(error){
                      alert(error.message)
                    }
                  }
                }
              ]

            )
          }}
        >
          <Text style={styles.deleteText}>Delete account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F1F4F9",
    paddingHorizontal: 20,
    paddingBottom: 35,
    alignItems: "center",
  },

  header: {
    width: "100%",
    backgroundColor: "#101D36",
    padding: 24,
    paddingTop: 40,
    marginBottom: 25,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },

  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#FFFFFF",
    letterSpacing: 0.3,
  },

  subtitle: {
    fontSize: 14,
    color: "#B8C5D9",
    marginTop: 7,
  },

  imageContainer: {
    marginBottom: 25,
    borderRadius: 100,
    padding: 5,
    backgroundColor: "#FFFFFF",
    elevation: 5,
    borderWidth: 3,
    borderColor: "#DCE5F2",
  },

  image: {
    width: 125,
    height: 125,
    borderRadius: 100,
  },

  form: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 20,
    elevation: 3,
    shadowColor: "#101D36",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: "#E5EAF2",
  },

  formTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#101D36",
    marginBottom: 22,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#334766",
    marginBottom: 9,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#D6DFEB",
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 15,
    color: "#101D36",
    backgroundColor: "#F7F9FC",
    marginBottom: 20,
  },

  saveButton: {
    backgroundColor: "#243B60",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,
    elevation: 2,
  },

  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 0.3,
  },

  actionsContainer: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5EAF2",
  },

  actionsTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#101D36",
    marginBottom: 15,
  },

  disconnectButton: {
    width: "100%",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D6B66C",
    alignItems: "center",
    backgroundColor: "#FFF9EA",
    marginBottom: 12,
  },

  disconnectText: {
    color: "#98701D",
    fontSize: 15,
    fontWeight: "600",
  },

  deleteButton: {
    width: "100%",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#FFF0F0",
    borderWidth: 1,
    borderColor: "#F3CACA",
  },

  deleteText: {
    color: "#C03939",
    fontSize: 15,
    fontWeight: "600",
  },
});
