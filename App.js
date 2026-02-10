import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, Text, View } from 'react-native';
import ItemsList from './components/ItemsList';

const user = {
firstName:'Greg',
lastName:'Lim'
};
const products = [
          {key: 'Devin'},
          {key: 'Dan'},
          {key: 'Dominic'},
          {key: 'Jackson'},
          {key: 'James'},
          {key: 'Joel'},
          {key: 'John'},
          {key: 'Jillian'},
          {key: 'Jimmy'},
          {key: 'Julie'},
        ];

function HomeScreen() {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top }}>
      <Text style={{ fontSize: 28 }}>Content is in safe area.</Text>
    </View>
    
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <HomeScreen />
      <SafeAreaView style={styles.container} >
        <View>
          <ItemsList lists={products} />
        </View>
      </SafeAreaView>
      <StatusBar style="auto" />
    </SafeAreaProvider>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
