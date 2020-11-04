import React, { useContext, useEffect, useState } from "react";
import axios from 'axios';
import qs from 'qs';
import { Image, View, TextInput, Text, TouchableHighlight, KeyboardAvoidingView, Platform, Alert } from "react-native";
import login from "../assets/styles/loginStyles";
import { database } from "../db/database";
import { GlobalContext } from '../context/MyContext'
export default function LoginSceen({ navigation }) {
  const [dataUser, setDataUser] = useState([]);
  const [tableUserCreate, setTableUserCreate] = useState(false);
  const [isRegisterLocal, setregisterLocal] = useState(false)
  const [username, setUsername] = useState('');
  const [passsword, setPassword] = useState();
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
  const formData = new FormData();
  // TODO AGG PANTALLA DE CARGA
  //TODO VERIFICAR EL METODO PARA QUE GUARDE BIEN LOS DATOS DEL USUARIO LOCALMENTE
  /**
   * ? consultamos si existe la table de usuarios si es asi consultamos alli primero
   */
  const goToHome =  () => {
    database.getUser(username, passsword, funcSetDataUser);
    /**
     * !validamos si dataUser esta vacia
     */
    if (dataUser === null || dataUser.length === 0) {
      formData.append("user", username);
      formData.append("password", passsword);
      axios.post(`http://sistemas.mpps.gob.ve/index.php/api/login`,
        formData,
        {
          header: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }).then(r => {
          if (r.data !== null || r.data.lenght > 0) {
              gC.setIdUser(r.data);
          }
        })
        .catch(e => {
          console.error(e)
          alert('Sus datos son incorrecto');
          gC.setIdUser(null);
        }).finally(()=>{
          if (gC.idUser !== null) {
            //console.info('aqui one')
            console.log(gC.idUser)
            /**
             * ! insertamos el id username y clave del usuario localmente
             */
            database.insertUser(gC.idUser, username, passsword, funcSetregisterLocal);
            if (isRegisterLocal) {
              database.setupDatabaseAsync();
              database.getFicha(gC.setDataGlobal, gC.idUser);
              navigation.navigate('PrincipalPages');
            }else {
              alert('no se pudieron guardar los datos del usuario localmente');
              database.setupDatabaseAsync();
              database.getFicha(gC.setDataGlobal, gC.idUser);
              navigation.navigate('PrincipalPages');
            } 
          }else{
            console.log('no esta seteando el valor')
          }
        })
    }else if (dataUser !== null || dataUser.length > 0) {
      dataUser.map((val)=> {
        gC.setIdUser(val.idsuis);
      });
      //console.log(gC.idUser)
      //console.log(dataUser)
      database.getFicha(gC.setDataGlobal, gC.idUser);
      database.setupDatabaseAsync();
      navigation.navigate('PrincipalPages');
    }else {
      alert('Error del Servidor')
    }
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
