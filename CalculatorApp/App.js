
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [currentValue, setCurrentValue] = useState('');
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);

  const handleNumberPress = (num) => {
    if (display === '0' || display === '-0') {
      setDisplay(num.toString());
      setCurrentValue(num.toString());
    } else {
      setDisplay(display + num);
      setCurrentValue(currentValue + num);
    }
  };

  const handleOperatorPress = (op) => {
    if (currentValue === '') return;

    if (previousValue === null) {
      setPreviousValue(currentValue);
      setCurrentValue('');
      setOperator(op);
      setDisplay(display + ' ' + op + ' ');
    } else {
      const result = calculate();
      setPreviousValue(result.toString());
      setCurrentValue('');
      setOperator(op);
      setDisplay(result.toString() + ' ' + op + ' ');
    }
  };

  const handleEqualsPress = () => {
    if (operator === null || previousValue === null || currentValue === '') {
      return;
    }
    const result = calculate();
    setDisplay(result.toString());
    setCurrentValue(result.toString());
    setPreviousValue(null);
    setOperator(null);
  };

  const calculate = () => {
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    switch (operator) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '*':
        return prev * current;
      case '/':
        return prev / current;
      default:
        return current;
    }
  };

  const handleClearPress = () => {
    setDisplay('0');
    setCurrentValue('');
    setOperator(null);
    setPreviousValue(null);
  };

  const handleDecimalPress = () => {
    if (!currentValue.includes('.')) {
      setDisplay(display + '.');
      setCurrentValue(currentValue + '.');
    }
  };

  const handleSignChange = () => {
    if (display === '0') return;
    const newValue = parseFloat(currentValue) * -1;
    setDisplay(newValue.toString());
    setCurrentValue(newValue.toString());
  };

  const renderButton = (value, type = 'number') => {
    return (
      <TouchableOpacity
        key={value}
        style={[
          styles.button,
          type === 'operator' && styles.operatorButton,
          type === 'clear' && styles.clearButton,
          type === 'equals' && styles.equalsButton,
          type === 'zero' && styles.zeroButton,
        ]}
        onPress={() => {
          if (type === 'number') {
            handleNumberPress(value);
          } else if (type === 'operator') {
            handleOperatorPress(value);
          } else if (type === 'equals') {
            handleEqualsPress();
          } else if (type === 'clear') {
            handleClearPress();
          } else if (type === 'decimal') {
            handleDecimalPress();
          } else if (type === 'sign') {
            handleSignChange();
          }
        }}>
        <Text style={styles.buttonText}>{value}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.displayContainer}>
        <Text style={styles.displayText}>{display}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          {renderButton('AC', 'clear')}
          {renderButton('+/-', 'sign')}
          {renderButton('%', 'operator')}
          {renderButton('/', 'operator')}
        </View>
        <View style={styles.row}>
          {renderButton('7')}
          {renderButton('8')}
          {renderButton('9')}
          {renderButton('*', 'operator')}
        </View>
        <View style={styles.row}>
          {renderButton('4')}
          {renderButton('5')}
          {renderButton('6')}
          {renderButton('-', 'operator')}
        </View>
        <View style={styles.row}>
          {renderButton('1')}
          {renderButton('2')}
          {renderButton('3')}
          {renderButton('+', 'operator')}
        </View>
        <View style={styles.row}>
          {renderButton('0', 'zero')}
          {renderButton('.', 'decimal')}
          {renderButton('=', 'equals')}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282c34',
    justifyContent: 'flex-end',
  },
  displayContainer: {
    flex: 0.3,
    backgroundColor: '#282c34',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
  },
  displayText: {
    fontSize: 70,
    color: '#FFD700',
  },
  buttonsContainer: {
    flex: 0.7,
    backgroundColor: '#1c1c1c',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  button: {
    width: 75,
    height: 75,
    borderRadius: 37.5,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
  },
  buttonText: {
    fontSize: 30,
    color: '#FFFFFF',
  },
  operatorButton: {
    backgroundColor: '#FFD700',
  },
  clearButton: {
    backgroundColor: '#A5A5A5',
  },
  equalsButton: {
    backgroundColor: '#FFD700',
    flexGrow: 1,
    width: 'auto',
    borderRadius: 37.5,
  },
  zeroButton: {
    flexGrow: 1,
    width: 'auto',
    borderRadius: 37.5,
  },
});


