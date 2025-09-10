import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MenuScreen from './src/screens/Menuscreen';

import IngredientScreen from './src/screens/IngredientScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Menu">
        <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Party Menu Selection' }} />
        <Stack.Screen name="Ingredient" component={IngredientScreen} options={{ title: 'Ingredients' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;