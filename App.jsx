import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [input, setInput] = useState("");

  const handlePress = (value) => {
    if (value === "AC") {
      setInput("")
    } 
    else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };


  const buttons = [
    ["AC", "/", "*", "-"],
    ["7", "8", "9", "+"],
    ["4", "5", "6", "="],
    ["1", "2", "3", "0"],
  ];

 return (
  <View style={styles.container}>
    {/* Display */}
    <View style = {styles.display}>
      <Text style={styles.displayDisplayText}>{input}</Text>
    </View>

    {/* Buttons */}
    {buttons.map((row, i) => (
      <View key={i} style={styles.row}>
        {row.map((btn, j) => (
         
         <TouchableOpacity
          key={j}
          style={styles.button}
          onPress={() => handlePress(btn)}>

            <Text style={styles.buttonText}>{btn}</Text>
             </TouchableOpacity>
        ))}
      </View>
    ))}
  </View>
 );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  display: {
    flex: 2,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    padding: 20,
  },

  displayDisplayText: {
    fontSize: 48,
    color: "#fff",
  },

  row: {
    flex: 1,
    flexDirection: "row",
  },

  button: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 0.5,
    borderColor: "#333",
  },

  buttonText: {
    fontSize: 24,
    color: "#fff",
  },
});