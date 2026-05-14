import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const buttons = [
  ["C", "+/-", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["0", ".", "="],
];

export default function App() {
  const [display, setDisplay] = useState("0");
  const [firstValue, setFirstValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);

  const handlePress = (value: string) => {
    // CLEAR
    if (value === "C") {
      setDisplay("0");
      setFirstValue(null);
      setOperator(null);
      return;
    }

    // OPERATORS
    if (["+", "−", "×", "÷"].includes(value)) {
      setFirstValue(Number(display));
      setOperator(value);
      setDisplay("0");
      return;
    }

    // EQUALS
    if (value === "=" && firstValue !== null && operator) {
      const secondValue = Number(display);
      let result = 0;

      switch (operator) {
        case "+":
          result = firstValue + secondValue;
          break;

        case "−":
          result = firstValue - secondValue;
          break;

        case "×":
          result = firstValue * secondValue;
          break;

        case "÷":
          result = firstValue / secondValue;
          break;
      }

      setDisplay(result.toString());
      setFirstValue(null);
      setOperator(null);
      return;
    }

    // PLUS / MINUS
    if (value === "+/-") {
      setDisplay((Number(display) * -1).toString());
      return;
    }

    // PERCENT
    if (value === "%") {
      setDisplay((Number(display) / 100).toString());
      return;
    }

    // DECIMAL
    if (value === ".") {
      if (!display.includes(".")) {
        setDisplay(display + ".");
      }
      return;
    }

    // NUMBERS
    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const renderButton = (
    label: string,
    isOperator = false,
    isTop = false,
    isZero = false
  ) => {
    return (
      <TouchableOpacity
        key={label}
        style={[
          styles.button,
          isOperator && styles.operatorButton,
          isTop && styles.topButton,
          isZero && styles.zeroButton,
        ]}
        onPress={() => handlePress(label)}
      >
        <Text
          style={[
            styles.buttonText,
            isTop && styles.topButtonText,
          ]}
        >
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Mitch Calculator</Text>

      <View style={styles.displayContainer}>
        <Text
          style={styles.displayText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {display}
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View style={styles.row} key={rowIndex}>
            {row.map((btn) => {
              const isOperator =
                ["÷", "×", "−", "+", "="].includes(btn);

              const isTop =
                ["C", "+/-", "%"].includes(btn);

              const isZero = btn === "0";

              return renderButton(
                btn,
                isOperator,
                isTop,
                isZero
              );
            })}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const BUTTON_SIZE = 78;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 25,
  },

  heading: {
    color: "#578f3fff",
    fontSize: 40,
    fontWeight: "700",
    marginBottom: 40,
    alignSelf: "center",
  },

  displayContainer: {
    alignItems: "flex-end",
    marginBottom: 20,
    paddingHorizontal: 10,
  },

  displayText: {
    color: "#fff",
    fontSize: 90,
    fontWeight: "300",
  },

  buttonsContainer: {
    gap: 14,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: "#333333",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 34,
    fontWeight: "400",
  },

  topButton: {
    backgroundColor: "#A5A5A5",
  },

  topButtonText: {
    color: "#000",
  },

  operatorButton: {
    backgroundColor: "#0aff1eff",
  },

  zeroButton: {
    width: BUTTON_SIZE * 2 + 14,
    alignItems: "flex-start",
    paddingLeft: 30,
  },
});