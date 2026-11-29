import {

  FlatList,

  Image,

  StyleSheet,

  Text,

  TextInput,

  View,

} from "react-native";



import { Ionicons } from "@expo/vector-icons";



const messages = [

  {

    id: "1",

    texte: "Salut, comment ça va ?",

    type: "received",

    heure: "10:20",

  },

  {

    id: "2",

    texte: "Salut ! Ça va bien, merci 😊",

    type: "sent",

    heure: "10:22",

  },

  { id: "3", texte: "Quoi de neuf ?", type: "received", heure: "10:23" },

  { id: "4", texte: "Tout va bien 😊", type: "sent", heure: "10:24" },

];



export default function Chat() {

  return (

    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require("../assets/profil.jpg")}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.nom}>Nom du contact</Text>
            <Text style={styles.status}>En ligne</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Ionicons name="call-outline" size={22} color="#C49A35" />
          <Ionicons name="ellipsis-vertical" size={22} color="#555" />
        </View>

      </View>

      {/* Liste des messages */}
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messagesContent}
        renderItem={() => (
          <View>
            <Text> mmsg</Text>
          </View>
        )}
      />
      {/* Zone de saisie */}
      <View style={styles.inputArea}>
        <View style={styles.inputBox}>
          <Ionicons name="happy-outline" size={23} color="#C49A35" />
          <TextInput
            placeholder="Votre message..."
            placeholderTextColor="#999"
            style={styles.input}
          />
        </View>
        <View style={styles.sendButton}>
          <Ionicons name="send" size={21} color="#FFFFFF" />
        </View>
      </View>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F6FA",
  },
  header: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#C49A35",
    marginRight: 12,
  },
  nom: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#222",
  },
  status: {
    fontSize: 12,
    color: "#44B878",
    marginTop: 3,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  messagesContent: {
    padding: 15,
    paddingBottom: 20,
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#F5F6FA",
    gap: 10,
  },
  inputBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 14,
    height: 52,
    gap: 12,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#333",
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: "#C49A35",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
});
