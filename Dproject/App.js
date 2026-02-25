import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, TextInput, Image, View, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Button } from 'react-native-web';



function LoginScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5dec5' }}>
      <Image
        style={styles.avatar}
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/6388/6388307.png'
        }}
      />

      <Text style={styles.texto} >

        Login
      </Text>
      <TextInput style={styles.input}
        placeholder='Digite login'
        keyboardType='text'
      />
      <Text style={styles.texto} >

        Senha
      </Text>
      <TextInput style={styles.input}
        placeholder='Digite sua senha'
        keyboardType='numeric'
        secureTextEntry
      />
      <View style={{ width: 300, marginBottom: 20 }}>
        <Button title='login' onPress={() => navigation.navigate('Contatos')} />
      </View>
      <View style={{ width: 300 }}>
        <Button title='Cadastre-se' onPress={() => navigation.navigate('recuperar')} />
      </View>
    </View>
  );
}
function recuperarScreen({ navigation }) {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#4399e9' }}>
      <Text> Home Screen</Text>
      <Button title='login' onPress={() => navigation.navigate('login')} />
    </View>
  );
}
function ContatoScreen({ navigation }) {
  return (
    <ScrollView >
      <View style={{flexDirection:'row'}}>
      <Image
        style={{ width: 80,height:80 }}
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/6388/6388307.png'
        }}
      />
      <View style={{marginTop:20}}>
      <Text> João Guilherme</Text>
      <Text> Celular: 999999999</Text>
      </View>
      </View>
      <Image
        style={{ width: 80,height:80 }}
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/6388/6388307.png'
        }}
      />
      <Image
        style={{ width: 80,height:80 }}
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/6388/6388307.png'
        }}
      />
    </ScrollView>
  );
}
const stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <stack.Navigator>
        <stack.Screen name='login' component={LoginScreen}
          options={{
            title: 'login',
            headerTitleAlign: 'center'

          }} />
        <stack.Screen name='recuperar' component={recuperarScreen} />
        <stack.Screen name='Contatos' component={ContatoScreen} />
      </stack.Navigator>
    </NavigationContainer>
  );
}
export default App;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e94343',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 100,
    height: 100,

  },
  input: {
    height: 50,
    width: 300,
    borderColor: '#000000',
    backgroundColor: '#f5f5ee',
    marginBottom: 20,
  },
  texto: {
    marginRight: 250,
    margin: 0,
    marginTop: 30,
    fontSize: 20,
  },
});


