import React, { useContext, useState } from "react";
import axios from 'axios';
import { Image, View, TextInput, Text, TouchableHighlight, KeyboardAvoidingView } from "react-native";
import login from "../assets/styles/loginStyles";
import {database} from "../db/database";
import {GlobalContext} from '../context/MyContext'
export default function LoginSceen({ navigation }) {
  const [isLogin, setIsLogin] = useState(false)
  const gC = useContext(GlobalContext)
  const goToHome  = () => {
    navigation.navigate('PrincipalPages');
    database.setupDatabaseAsync()
    database.getFicha(gC.setDataGlobal)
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
        />
        <TextInput
          style={login.inputDark}
          autoCompleteType="password"
          placeholder="Contraseña"
          placeholderTextColor="white"
          textContentType="password"
          secureTextEntry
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
