
import {

  FlatList,

  Image,

  StyleSheet,

  Text,

  TextInput,

  TouchableOpacity,

  View,

} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import firebase from "../Config";
import { useEffect, useState } from "react";
const database=firebase.database()
const ref_All_Discutions=database.ref("All_Discussions")

export default function Chat(props) {
  const currentid=props.route.params.currentid
  const secondid=props.route.params.secondid
  const id_disc=currentid>secondid?currentid+secondid:secondid+currentid //si user1 et user2 il mait user2user1
  const ref_OneDiscussion=ref_All_Discutions.child(id_disc)
  const ref_Messagerie=ref_OneDiscussion.child("Messagerie")

  const [unMessage,setUnMessage]=useState()
  const [listMessages,setlistMessages]=useState([])

  //lire les messages depuis firebase
  //piege de boucle infinie donc on utilise useEffect()

  useEffect(()=>{
    //first
    ref_Messagerie.on("value",(snapshot)=>{ 
    var d=[]
    snapshot.forEach((one_msg)=>{
      d.push(one_msg.val())
    })
    setlistMessages(d)
  })

    return()=>{
      //second
      ref_Messagerie.off()
    }
  },[]
  )

  return (

    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatarContainer}>
            <Image
              source={require("../assets/profil.jpg")}
              style={styles.avatar}
            />
            <View style={styles.onlineIndicator} />
          </View>

          <View>
            <Text style={styles.nom}>Nom du contact</Text>
            <Text style={styles.status}>En ligne</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="call-outline" size={21} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="ellipsis-vertical" size={21} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Liste des messages */}
      <FlatList
        data={listMessages}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messagesContent}
        renderItem={({item}) => {
          const imSender=item.sender==currentid //si il sagit de sender ou receiver

          return(
            <View style={imSender?styles.senderRow:styles.receiverRow}>
              <Image
                source={require("../assets/profil.jpg")}
                style={styles.messageAvatar}
              />

              <View style={imSender?styles.senderMessage:styles.receiverMessage}>
                <Text style={imSender?styles.senderText:styles.receiverText}>
                  {item.valeur}
                </Text>

                <Text style={imSender?styles.senderTime:styles.receiverTime}>
                  {item.time}
                </Text>
              </View>
            </View>
          )
        }}
      />

      {/* Zone de saisie */}
      <View style={styles.inputArea}>
        <View style={styles.inputBox}>
          <Ionicons name="happy-outline" size={23} color="#647C9F" />

          <TextInput
            onChangeText={(txt)=>{setUnMessage(txt)}}
            placeholder="Votre message..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={unMessage}
          />
        </View>

        <TouchableOpacity 
          style={styles.sendButton}
          onPress={()=>{
            const key=ref_Messagerie.push().key
            const ref_oneMessage=ref_Messagerie.child(key)
            ref_oneMessage.set({
              id:key,
              type:"text",
              valeur:unMessage,
              time:new Date().toLocaleDateString(),
              sender:currentid,
              receiver:secondid,
              //on peut ajouter la reaction sur le message
            }).then(()=>{
              setUnMessage("")
            })
    
          }}
        >
          <Ionicons name="send" size={21} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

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
    paddingHorizontal: 18,
    paddingVertical: 16,
    paddingTop: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 5,
    shadowColor: "#101D36",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarContainer: {
    position: "relative",
    marginRight: 13,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#8FA9CE",
  },

  onlineIndicator: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 10,
    backgroundColor: "#4ADE80",
    bottom: 0,
    right: 0,
    borderWidth: 2,
    borderColor: "#101D36",
  },

  nom: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  status: {
    fontSize: 12,
    color: "#7FE0A6",
    marginTop: 4,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#263B5D",
    justifyContent: "center",
    alignItems: "center",
  },

  messagesContent: {
    padding: 15,
    paddingBottom: 25,
  },

  senderRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    marginVertical: 7,
  },

  receiverRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    marginVertical: 7,
  },

  messageAvatar: {
    width: 30,
    height: 30,
    borderRadius: 50,
    marginRight: 8,
    marginBottom: 3,
  },

  senderMessage: {
    maxWidth: "78%",
    backgroundColor: "#243B60",
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 18,
    borderBottomRightRadius: 5,
    elevation: 2,
  },

  receiverMessage: {
    maxWidth: "78%",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 18,
    borderBottomLeftRadius: 5,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5EAF2",
  },

  senderText: {
    fontSize: 15,
    color: "#FFFFFF",
    lineHeight: 22,
  },

  receiverText: {
    fontSize: 15,
    color: "#101D36",
    lineHeight: 22,
  },

  senderTime: {
    fontSize: 10,
    color: "#B8C5D9",
    textAlign: "right",
    marginTop: 6,
  },

  receiverTime: {
    fontSize: 10,
    color: "#94A3B8",
    textAlign: "right",
    marginTop: 6,
  },

  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: "#E5EAF2",
    elevation: 5,
  },

  inputBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F4F9",
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 52,
    gap: 10,
    borderWidth: 1,
    borderColor: "#E0E7F0",
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#101D36",
  },

  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 17,
    backgroundColor: "#243B60",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#101D36",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

});
