import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PlayersScreen } from './src/screens/PlayersScreen';
import { MatchesScreen } from './src/screens/MatchesScreen';
import { MatchDetailsScreen } from './src/screens/MatchDetailsScreen';
import { PlayerProvider } from './src/context/PlayerContext';
import { MatchProvider } from './src/context/MatchContext';
import { StatusBar } from 'expo-status-bar';

export type RootStackParamList = {
  Players: undefined;
  Matches: undefined;
  MatchDetails: { matchId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PlayerProvider>
      <MatchProvider>
        <StatusBar style="dark" />
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Matches">
            <Stack.Screen name="Matches" component={MatchesScreen} options={{ title: 'Partidas' }} />
            <Stack.Screen name="Players" component={PlayersScreen} options={{ title: 'Jogadores' }} />
            <Stack.Screen name="MatchDetails" component={MatchDetailsScreen} options={{ title: 'Detalhes' }} />
          </Stack.Navigator>
        </NavigationContainer>
      </MatchProvider>
    </PlayerProvider>
  );
}
