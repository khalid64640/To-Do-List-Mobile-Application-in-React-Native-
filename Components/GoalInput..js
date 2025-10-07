
import { View, TextInput, Text, StyleSheet, TouchableOpacity, Pressable, Modal, Button, Image } from 'react-native';
import { useState } from 'react';

function GoalInput(props) {

  const [text, setText] = useState("");

  function inputTextHandler(enteredText) {
    setText(enteredText);
  }

  const addHandler = () => {
    props.onAddGoal(text);
    setText("");
  }

  const removeHandler = () => {
    props.setModalIsVisible(false);
  }

  return (
    <Modal
      visible={props.visible}
      animationType='slide'
      style = {styles.entirModleStyle}
    >
      <View style = {styles.imageContainer}>
          <Image style={styles.image} source={require('../assets/Image/khalid.jpeg')} />
      </View>
      <View style={styles.inputContainer}>
        <View style={styles.list}>
        <Text style={styles.listStyle}>Add List</Text>
      </View>
        <TextInput
          placeholder="Enter Your Name"
          style={styles.textInput}
          value={text}
          onChangeText={inputTextHandler}
        />
      
        <View>
          {/* when can sue the TouchableOpacity Component like button  */}

          {/* <Button 
        title='Submit'
        onPress={addHandler}
        style = { styles.button}
        />
        <Button
        title='Cancel'
        onPress={removeHandler}
        style = {styles.cancelButton}
        /> */}

          {/* موږ کولای شو چې د بټن پر ځای مو له TouchableOpacity ځخه هم استفاده وکړه دا معنا لری چې کله په دغه ځای باندې لمس ترسره کیږي نو دا کار د کیږي */}
          <TouchableOpacity style={styles.button} onPress={addHandler}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
        <View>
          {/* همداسې موږ کولای شو چې د بټن پر ځای باندې پریسیبل کمپوننټ څخه هم استفاده وکړه */}
          <Pressable style={styles.cancelButton} onPress={removeHandler} >
            <Text style={styles.buttonText}>Cancel</Text>
          </Pressable>
        </View>
      </View>
      <View>
        <Text style = {styles.copyRight}><Text style = {styles.design}>Designed</Text> By <Text style = {styles.khalidStyle}>Eng.Khalid </Text><Text style = {styles.khairkhwaStyle}>Khairkhwa</Text></Text>
      </View>
    </Modal>
  )
}


export default GoalInput;

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 10,
    flexDirection: "column",
    height: 190,
    marginLeft: 12,
    marginRight: 12,
    
  },
  textInput: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: "green",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    
  },
  button: {
    marginTop: 8,
    marginLeft: 10,
    marginRight: 10,
    backgroundColor: "#4CAF50",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
    marginBottom: 12,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center"
  },
  cancelButton: {
    marginLeft: 10,
    marginRight: 10,
    backgroundColor: "red",
    color: "white",
    marginLeft: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  list: {
    marginTop: 10,
  },
  listStyle: {
    textAlign: "center",
    color: "green"

  },
  image: {
    width: 70,
    height: 70,
    
  },
  imageContainer: {
    marginTop: 10,
    alignItems: "center"
  },
  entirModleStyle: {
    backgroundColor: "#311b6b"
  },
  copyRight: {
    textAlign: "center",
    marginTop: 30,
  },
  design: {
    fontWeight: "900",
    fontStyle: "italic",
    fontSize: 17,
    color: "green",
  },
  khalidStyle: {
    fontWeight: "700",
    fontSize: 15,
    color: "blue"
  },
  khairkhwaStyle: {
    fontSize: 15,
    fontWeight: "700",
   
  }

});