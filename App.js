import { useEffect } from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from './screens/Dashboard';
import Expenses from './screens/Expenses';
import Savings from './screens/Savings';
import ExportData from './screens/ExportData';
import { Appearance } from 'react-native';
import { setupDatabase } from './database';

const Tab = createBottomTabNavigator();

export default function App() {
  useEffect(()=>{setupDatabase();},[]);
  const colorScheme = Appearance.getColorScheme();
  return (
    <NavigationContainer theme={colorScheme==='dark'?DarkTheme:DefaultTheme}>
      <Tab.Navigator>
        <Tab.Screen name="Resumo" component={Dashboard}/>
        <Tab.Screen name="Despesas" component={Expenses}/>
        <Tab.Screen name="Poupança" component={Savings}/>
        <Tab.Screen name="Exportar" component={ExportData}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}