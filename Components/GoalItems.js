import { View, Text, TouchableOpacity,StyleSheet } from "react-native";

function GoalItems({ deleteHandler, itemData, index }) {
   return (
      <View key={index} style={styles.goalItem}>
         <Text style={styles.goalText}>{itemData.text}</Text>
         <TouchableOpacity
            style={styles.buttonText}
            onPress={() => deleteHandler(itemData.id)}
         >
            <Text style={styles.deleteButtonText}>Delete</Text>
         </TouchableOpacity>
      </View>
   );
}

const styles = StyleSheet.create({
   goalItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#ffffff",
      padding: 10,
      marginVertical: 5,
      borderRadius: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
   },

   goalText: {
      fontSize: 16,
      color: "#343a40",
   },
   deleteButtonText: {
      color: "white",
      fontSize: 14,
      borderBottomColor: "red",
      borderWidth: 1,
      padding: 4,
      borderRadius: 5,
      backgroundColor: "red"
    },
    buttonText: {
      color: "#ffffff",
      fontSize: 16,
      fontWeight: "bold",
      textAlign: "center"
    },
  
});
export default GoalItems;