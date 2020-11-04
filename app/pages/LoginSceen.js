import React, { useContext, useEffect, useState } from "react";
import axios from 'axios';
import qs from 'qs';
import { Image, View, TextInput, Text, TouchableHighlight, KeyboardAvoidingView, Platform, Alert } from "react-native";
import login from "../assets/styles/loginStyles";
import { database } from "../db/database";
import { GlobalContext } from '../context/MyContext'

export default function LoginSceen({ navigation }) {
  const [dataUser, setDataUser] = useState(null);
  const [tableUserCreate, setTableUserCreate] = useState(false);
  const [isRegisterLocal, setregisterLocal] = useState(false)
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState();
  const [existTable, setExistTable] = useState(false);
  const gC = useContext(GlobalContext);

  const funcSetregisterLocal = () => {
    setregisterLocal(true);
  }

  const functSetExistTable = () => {
    setExistTable(true)
  }

  const funcSetDataUser = (val) => {
    setDataUser(val)
  }

  /*
   * Crea las tablas en BD al inicio
   */
  useEffect(() => {
    database.setupDatabaseAsync();
    database.setupDatabaseUserAsync();
  }, []);

  /*
   * Al cambiar dataUser realiza la accion segun su valor 
   */
  useEffect(() => {
    //Si es null, no hace nada
    if (!dataUser) return;

    //Si no se encontro el usuario en la BD busca en el suis
    if (Object.keys(dataUser).length === 0) {
      console.log("No encontro el usuario en BD");
      const formData = new FormData();
      formData.append("user", username);
      formData.append("password", password);
      axios.post(`http://sistemas.mpps.gob.ve/index.php/api/login`,
        formData,
        {
          header: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }).then(r => {
          if (r.data) {
            database.insertUser(r.data, username, password, funcSetDataUser);
          } else {
            gC.setIdUser(null);
            setDataUser(null);
          }
        })
        .catch(e => {
          console.error(e)
          alert('Sus datos son incorrectos');
          gC.setIdUser(null);
          setDataUser(null);
        });
    } else {
      //Encontro el usuario en BD, asigna los valores
      console.log("Encontro el usuario en BD: ", dataUser);
      gC.setIdUser(dataUser.idsuis);
      database.getFicha(gC.setDataGlobal, gC.idUser);
      navigation.navigate('PrincipalPages');
    }
  }, [dataUser]);

  // TODO AGG PANTALLA DE CARGA
  //TODO VERIFICAR EL METODO PARA QUE GUARDE BIEN LOS DATOS DEL USUARIO LOCALMENTE
  /*
   * Busca el usuario en BD
   */
  const searchUser = () => {
    if (!username || !password) {
      alert("No se ingresaron los datos");
      return;
    }

    database.getUser(username, password, funcSetDataUser);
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
          <TouchableHighlight onPress={searchUser} underlayColor='transparent'>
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
