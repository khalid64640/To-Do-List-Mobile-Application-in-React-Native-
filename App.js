import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Button
} from "react-native";
import { StatusBar } from "expo-status-bar";
import GoalItems from "./Components/GoalItems";
import GoalInput from "./Components/GoalInput.";

export default function App() {
  
  const [modalIsVisable, setModalIsVisible] = useState(false);
  const [courseGoals, setCourseGoals] = useState([]);

  console.log(courseGoals, 'Show all Data Show--------------------------');
  function StartAddGoalHandler(){
    setModalIsVisible(true);
  }

  function addHandler(text) {
    if (text.trim().length > 0) {
      setCourseGoals((courseGoals) => [
        ...courseGoals,
        { text: text, id: Math.random().toString() },
      ]);
      alert("ډیټا مو په کامیابۍ سره اضافه کړه !");
      // setModalIsVisible(false);
      
    } else {
      alert("مهرباني وکړی لیکنه داخله کړئ");
    }
  }

  function deleteHandler(idToDelete) {
    setCourseGoals((courseGoals) =>
      courseGoals.filter((goal) => goal.id !== idToDelete)
    );
    alert("ریکارډ مو په کامیابۍ سره ډیلیټ کړو !");
  }

  return (
    <>
    <StatusBar />
    <View style={styles.appContainer}>
      <Button
      title="Add New Goal"
      onPress={StartAddGoalHandler}
     />
       <GoalInput visible = {modalIsVisable} onAddGoal = {addHandler} setModalIsVisible = {setModalIsVisible}/>
      <View style={styles.goalContainer}>
        <Text style={styles.headerText}>List of the Course Goals:</Text>
        <FlatList
        style = {styles.showData}
          data={courseGoals}
          renderItem={({ item }) => (
            <GoalItems deleteHandler={deleteHandler} itemData={item} />
          )}
          keyExtractor={(item) => item.id}
        />


      </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  showData: {
    direction: "rtl"
  },
  appContainer: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  goalContainer: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#e9ecef",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: "#FF5252",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
  },

});
