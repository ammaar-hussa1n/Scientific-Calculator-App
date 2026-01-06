import { StyleSheet, Text, Button, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inputbox}>
        <Text style={{fontSize: 40, fontWeight: 300}}>6527365123</Text>
      </View>
      <View style={styles.keypad}>
        <Button title="C" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  inputbox: {
    flex: 1,
    padding: 20,
    backgroundColor: 'grey',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  keypad: {
    flex: 2,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
