import React, { useContext, useState   } from "react";
import axios from 'axios';
import qs from 'qs';
import { Image, View, TextInput, Text, TouchableHighlight, KeyboardAvoidingView } from "react-native";
import login from "../assets/styles/loginStyles";
import {database} from "../db/database";
import {GlobalContext} from '../context/MyContext'
export default function LoginSceen({ navigation }) {
  const [isLogin, setIsLogin] = useState(false);
  const [username, setUsername] = useState('');
  const [passsword, setPassword] = useState();
  const gC = useContext(GlobalContext);
  const params = JSON.stringify({
    user: username,
    passsword: passsword
    });
  const  goToHome  = async () => {
    
    try {
      await fetch('http://127.0.0.1:8080/suis/web/index.php/api/login', {
      method: 'POST',
      headers: {
        'content-type': 'application/x-www-form-urlencoded'
      },
      body: JSON.stringify({
        user: 'jvargas',
        passwword: '123456',
      }),
    });
    }catch (err){
      console.error(err);
    }
    //navigation.navigate('PrincipalPages');
    //database.setupDatabaseAsync()
    //database.getFicha(gC.setDataGlobal)
  }
  return (
    <KeyboardAvoidingView
    behavior={Platform.OS == "ios" ? "padding" : "height"}
            style={login.container}
            >
    <View style={login.bgGroundDark}>
      <View style={login.logoLogin}>
        <Image source={require("../assets/images/mpps-logo.png")} />
      </View>
      <View style={login.inputContainerDark}>
        <TextInput
          style={login.inputDark}
          autoCompleteType="username"
          autoFocus
          placeholder="Usuario"
          placeholderTextColor="white"
          onChangeText={text => setUsername(text)}
        />
        <TextInput
          style={login.inputDark}
          autoCompleteType="password"
          placeholder="Contraseña"
          placeholderTextColor="white"
          textContentType="password"
          secureTextEntry
          onChangeText={text => setPassword(text)}
        />
      </View>
      <View style={login.contentButonLogin}>
        <TouchableHighlight onPress={() => goToHome()} underlayColor='transparent'>
          <View style={login.buttLogin}>
            <Text style={login.textButoon}>Iniciar</Text>
          </View>
        </TouchableHighlight>
      </View>
      {/**
      <View style={login.singInFingerCont}>
        <TouchableHighlight>
          <View style={login.buttLoginFinger}>
            <View style={login.textFingerCont}>
              <Text style={login.textButoonFinger}>
                Ingresar con huella dactilar
              </Text>
            </View>
              * ?paradespues TODO <View style={{ marginLeft: 44 }}>
              <Image
                style={login.huellaSingin}
                source={require("../assets/images/huella-dactilar.png")}
              />
          </View>
        </TouchableHighlight>
      </View>
            </View> */}
      <View style={login.suisContText}>
        <Text style={login.suisText}>SUIS</Text>
      </View>
    </View>
    </KeyboardAvoidingView>
  );
}
