
import { FlatList, Image, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import firebase from "../../Config";
import { useEffect, useState } from "react";

const database = firebase.database();
const ref_All_Accounts = database.ref("AllAccounts");

export default function AccountList(props) {

    const UserID=props.route.params.UserID

    const [data,setData]=useState([])
    //lecture des donnes depuis firebase

    //useEffect pour ne tomber pas dans le boucle infinie de rerender avec useState
    useEffect(()=>{
        //first
         ref_All_Accounts.on("value",(snapshot)=>{
        var d=[]
        snapshot.forEach(account=>{
            d.push(account.val())
        })
        setData(d)
    })
        return()=>{
            //second
            ref_All_Accounts.off()

        }
    }, []//third
    )

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Account List</Text>
        <Text style={styles.subtitle}>Manage and view all accounts</Text>
        <View style={styles.counter}>
          <Text style={styles.counterText}>
            {data.length} Accounts
          </Text>
        </View>
      </View>

      <FlatList
        data={data}
        contentContainerStyle={styles.list}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => {
          return (
            <View style={styles.accountCard}>
              <View style={styles.userInfo}>
                <View style={styles.avatarContainer}>
                  <Image
                    style={styles.image}
                    source={require("../../assets/profil.jpg")}
                  />
                </View>

                <View style={styles.infoContainer}>
                  <Text style={styles.name}>{item.Nom}</Text>
                  <Text style={styles.username}>@{item.Pseudo}</Text>

                  <View style={styles.phoneContainer}>
                    <Text style={styles.phoneLabel}>PHONE</Text>
                    <Text style={styles.phone}>{item.Numero}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity 
                    style={styles.chatButton}
                    onPress={()=>{
                        props.navigation.navigate("Chat",{
                            currentid:UserID,
                            secondid:item.UserID
                        })

                    }}>
                  <Text style={styles.chatText}>Chat</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.callButton}>
                  <Text style={styles.callText}>Call</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.smsButton}>
                  <Text style={styles.smsText}>SMS</Text>
                </TouchableOpacity>
              </View>

            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F4F9",
  },

  header: {
    backgroundColor: "#101D36",
    paddingHorizontal: 24,
    paddingTop: 45,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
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

  counter: {
    alignSelf: "flex-start",
    backgroundColor: "#263B5D",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 18,
  },

  counterText: {
    color: "#DCE8FA",
    fontSize: 13,
    fontWeight: "600",
  },

  list: {
    padding: 18,
    paddingBottom: 30,
  },

  accountCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 17,
    marginBottom: 14,
    elevation: 3,
    shadowColor: "#101D36",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: "#E5EAF2",
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarContainer: {
    backgroundColor: "#E8EDF6",
    padding: 4,
    borderRadius: 50,
    marginRight: 15,
  },

  image: {
    width: 58,
    height: 58,
    borderRadius: 50,
  },

  infoContainer: {
    flex: 1,
  },

  name: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#101D36",
  },

  username: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 4,
  },

  phoneContainer: {
    marginTop: 12,
    backgroundColor: "#F1F4F9",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
  },

  phoneLabel: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#718096",
    letterSpacing: 1,
  },

  phone: {
    fontSize: 13,
    color: "#263B5D",
    fontWeight: "600",
    marginTop: 3,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#E8EDF4",
    gap: 8,
  },

  chatButton: {
    flex: 1,
    backgroundColor: "#E8EDF8",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },

  chatText: {
    color: "#243B60",
    fontSize: 13,
    fontWeight: "bold",
  },

  callButton: {
    flex: 1,
    backgroundColor: "#E5F5EC",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },

  callText: {
    color: "#198754",
    fontSize: 13,
    fontWeight: "bold",
  },

  smsButton: {
    flex: 1,
    backgroundColor: "#FFF4DF",
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: "center",
  },

  smsText: {
    color: "#B7791F",
    fontSize: 13,
    fontWeight: "bold",
  },
});
