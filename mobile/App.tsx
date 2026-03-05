import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { registerRootComponent } from 'expo';

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default registerRootComponent(App);

// import { registerRootComponent } from 'expo';
// import { Text, View } from 'react-native';

// function App() {
//   return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><Text>Test</Text></View>;
// }

// export default registerRootComponent(App);
