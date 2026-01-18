import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [output, setOutput] = useState("");

  const handlePress = (value: string) => {
    if (value === "C") {
      setOutput("");
    } else if (value === "⌫") {
      setOutput(prev => prev.slice(0, -1));
    } else if (value === "%" || value === "÷" || value === "×" || value === "−" || value === "+") {
      if ("%÷×−+".includes(output.slice(-1))) {
        setOutput(output.slice(0, -1) + value);
      }
      else {
        setOutput(prev => prev + value);
      }
    } else if (value === ".") {
      if (".".includes(output.slice(-1))) {               //Dosn't allow multiple decimals in a row
      }
      else {
        setOutput(prev => prev + value);
      }
    } else if (value === "=") {
      if ("%÷×−+".includes(output.slice(-1))) {
        return; // STOP calculation
      }

      let NewOutput = output;
      while (NewOutput.includes("%") || NewOutput.includes("÷") || NewOutput.includes("×")) {
        let operatorPos = -1;
        let operator = "";

        for (let i = 0; i < NewOutput.length; i++) {
          if (NewOutput[i] === "÷" || NewOutput[i] === "×" || NewOutput[i] === "%") {     //CHECK OPERATOR FOR BODMAS RULE
            operatorPos = i;
            operator = NewOutput[i];
            break; // Stop at first one
          }
        }

        if (operatorPos === -1) {
          // No operator found, just display the number
          return;
        }

        // STEP 2: Get LEFT number (from start until operator)
        let leftNumber = "";
        let rightNumber = "";
        let leftOperatorPos = -1;
        let rightOperatorPos = -1;

        for (let i = operatorPos - 1; i >= 0; i--) {
          if (NewOutput[i] === "÷" || NewOutput[i] === "×" || NewOutput[i] === "%" || NewOutput[i] === "+" || NewOutput[i] === "−") {
            leftOperatorPos = i;
            break; // Stop at previous operator
          }
        }
        for (let i = operatorPos + 1; i < NewOutput.length; i++) {
          if (NewOutput[i] === "÷" || NewOutput[i] === "×" || NewOutput[i] === "%" || NewOutput[i] === "+" || NewOutput[i] === "−") {
            rightOperatorPos = i;
            break; // Stop at next operator
          }
        }
        if (rightOperatorPos === -1) {
          rightOperatorPos = NewOutput.length;
        }


        for (let i = leftOperatorPos + 1; i < operatorPos; i++) {
          leftNumber += NewOutput[i];
        }
        for (let i = operatorPos + 1; i < rightOperatorPos; i++) {
          rightNumber += NewOutput[i];
        }
        let LNumber = Number(leftNumber);
        let RNumber = Number(rightNumber);

        let result = 0;
        if (operator === "%") {
          result = LNumber % RNumber;
        } else if (operator === "÷") {
          result = LNumber / RNumber;
        } else if (operator === "×") {
          result = LNumber * RNumber;
        }

        let sResult = result.toString();
        let Calculated = "";
        for (let i = 0; i <= leftOperatorPos; i++) {
          Calculated += NewOutput[i];
        }
        Calculated += sResult;
        for (let i = rightOperatorPos; i < NewOutput.length; i++) {
          Calculated += NewOutput[i];
        }
        NewOutput = Calculated;
      }
      while (NewOutput.includes("+") || NewOutput.includes("−") ) {
        let operatorPos = -1;
        let operator = "";

        for (let i = 0; i < NewOutput.length; i++) {
          if (NewOutput[i] === "+" || NewOutput[i] === "−") {     //CHECK OPERATORS
            operatorPos = i;
            operator = NewOutput[i];
            break; // Stop at first one
          }
        }

        if (operatorPos === -1) {
          // No operator found, just display the number
          return;
        }

        // STEP 2: Get LEFT number (from start until operator)
        let leftNumber = "";
        let rightNumber = "";
        let leftOperatorPos = -1;
        let rightOperatorPos = -1;

        for (let i = operatorPos - 1; i >= 0; i--) {
          if (NewOutput[i] === "+" || NewOutput[i] === "−") {
            leftOperatorPos = i;
            break; // Stop at previous operator
          }
        }
        for (let i = operatorPos + 1; i < NewOutput.length; i++) {
          if (NewOutput[i] === "+" || NewOutput[i] === "−") {
            rightOperatorPos = i;
            break; // Stop at next operator
          }
        }
        if (rightOperatorPos === -1) {
          rightOperatorPos = NewOutput.length;
        }


        for (let i = leftOperatorPos + 1; i < operatorPos; i++) {
          leftNumber += NewOutput[i];
        }
        for (let i = operatorPos + 1; i < rightOperatorPos; i++) {
          rightNumber += NewOutput[i];
        }
        let LNumber = Number(leftNumber);
        let RNumber = Number(rightNumber);

        let result = 0;
        if (operator === "+") {
          result = LNumber + RNumber;
        } else if (operator === "−") {
          result = LNumber - RNumber;
        }

        let sResult = result.toString();
        let Calculated = "";
        for (let i = 0; i <= leftOperatorPos; i++) {
          Calculated += NewOutput[i];
        }
        Calculated += sResult;
        for (let i = rightOperatorPos; i < NewOutput.length; i++) {
          Calculated += NewOutput[i];
        }
        NewOutput = Calculated;
      }
      setOutput(NewOutput);
    } else {
      setOutput(prev => prev + value);
    };
  }
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Display output={output} />
      <Buttons onPress={handlePress} />
    </SafeAreaView>
  );
}

function Buttons({ onPress }: { onPress: (value: string) => void }) {
  return (
    <View style={styles.keypad}>

      {/* Row 1 */}
      <View style={styles.row}>

        <TouchableOpacity style={styles.key} onPress={() => onPress("C")}>
          <Text style={{ color: 'red', fontSize: 24, fontWeight: 'bold' }}>C</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("%")}>
          <Text style={styles.specialKeyText}>%</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("⌫")}>
          <Text style={styles.specialKeyText}>⌫</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("÷")}>
          <Text style={styles.specialKeyText}>÷</Text>
        </TouchableOpacity>

      </View>

      {/* Row 2 */}
      <View style={styles.row}>

        <TouchableOpacity style={styles.key} onPress={() => onPress("7")}>
          <Text style={styles.keyText}>7</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("8")}>
          <Text style={styles.keyText}>8</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("9")}>
          <Text style={styles.keyText}>9</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("×")}>
          <Text style={styles.specialKeyText}>×</Text>
        </TouchableOpacity>

      </View>

      {/* Row 3 */}
      <View style={styles.row}>

        <TouchableOpacity style={styles.key} onPress={() => onPress("4")}>
          <Text style={styles.keyText}>4</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("5")}>
          <Text style={styles.keyText}>5</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("6")}>
          <Text style={styles.keyText}>6</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("−")}>
          <Text style={styles.specialKeyText}>−</Text>
        </TouchableOpacity>

      </View>

      {/* Row 4 */}
      <View style={styles.row}>

        <TouchableOpacity style={styles.key} onPress={() => onPress("1")}>
          <Text style={styles.keyText}>1</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("2")}>
          <Text style={styles.keyText}>2</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("3")}>
          <Text style={styles.keyText}>3</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress("+")}>
          <Text style={styles.specialKeyText}>+</Text>
        </TouchableOpacity>

      </View>

      {/* Row 5 */}
      <View style={styles.row}>

        <TouchableOpacity style={styles.key} onPress={() => onPress("0")}>
          <Text style={styles.keyText}>0</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.key} onPress={() => onPress(".")}>
          <Text style={styles.keyText}>.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.key, styles.equalKey]} onPress={() => onPress("=")}>
          <Text style={styles.keyText}>=</Text>
        </TouchableOpacity>


      </View>

    </View>
  );
}

function Display({ output }: { output: string }) {
  return (
    <View style={styles.output}>
      <Text style={{ color: 'white', fontSize: 32 }}>
        {output}
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  output: {
    flex: 1,
    padding: 20,
    backgroundColor: 'black',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  keypad: {
    flex: 2,
    backgroundColor: '#333',
    padding: 10,
    justifyContent: 'space-between',
  },

  key: {
    width: '22%',
    height: 70,
    margin: '1%',
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  keyText: {
    color: '#fff',
    fontSize: 24,
  },
  specialKeyText: {
    color: '#22c922ff',
    fontSize: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
  },
  equalKey: {
    backgroundColor: '#22c922ff',
    borderRadius: 14,
  },
});
