import React, { useContext, useEffect, useState } from 'react';
import {
    Text, View, ImageBackground, TouchableHighlight, Platform, KeyboardAvoidingView
} from "react-native";
import principal from "../assets/styles/principalStyle";
import InputSearch from "../components/InputSearch";
import Paginator from "../components/Paginator";
import DataTable from "../components/dataTable"
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faPowerOff } from '@fortawesome/free-solid-svg-icons';
import {GlobalContext} from '../context/MyContext'
function PrincipalPages({ navigation }) {
    const gC = useContext(GlobalContext)
    const closeSession = () => {
        gC.setIdUser(null)
    }
    useEffect(() => {
        if (gC.idUser === null) {
            navigation.navigate('LoginScreen')
        }else{
            console.log(gC.idUser);
            console.log(gC.estadoByEstablecimiento)
            console.log(gC.hasPermission)
        }
    }, [gC.idUser])
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS == "ios" ? "padding" : "height"}
            style={principal.container}
        >
            <View style={principal.bgGroundLight}>
                <ImageBackground source={require("../assets/images/bgPrincipal.jpg")} style={principal.bgImage}>
                    <View style={principal.btnLogout}>
                        <TouchableHighlight onPress={() => {navigation.navigate('LoginScreen');closeSession()}}>
                            <FontAwesomeIcon icon={faPowerOff} style={{ color: "#ffffff" }} />
                        </TouchableHighlight>
                    </View>
                    <View style={principal.header}>
                        <Text style={principal.titleOne}>
                            SUIS
                            </Text>
                        <Text style={principal.titleTwo}>
                            Registros de casos sopechosos
                            </Text>
                        <Text style={principal.titleTwo}>
                            COVID-19
                            </Text>
                    </View>
                    <View style={principal.headerTable}>
                        <View style={{ flex: 1, alignItems: "center", }}>
                            <TouchableHighlight onPress={() => navigation.navigate('Form')} underlayColor='transparent'>
                                <View style={principal.buttonAdd}>
                                    <Text style={principal.textButtonAdd}>Crear Nuevo</Text>
                                </View>
                            </TouchableHighlight>
                        </View>
                        <View style={{ flex: 1, alignItems: "center" }}>
                            <InputSearch
                                placeholder="BUSCAR....."
                                placeholderColor="#707070"
                                style={principal.InputSearch} />
                        </View>
                    </View>
                    <View style={principal.contTable}>
                        <View style={principal.theadTable}>
                            <Text style={principal.theadTableText}>
                                N
                                </Text>
                            <Text style={principal.theadTableText}>
                                DATOS DE LA PERSONA
                                </Text>
                        </View>
                        <DataTable
                            styleInfoTable={principal.styleInfoTable}
                            styleIconTables={principal.styleIconTables}
                            dataTable={gC.dataGlobal}
                            styeContItemList={principal.contItemList}
                            styleItemList={principal.itemList}
                            styleIconStatusDone={principal.styleIconStatusDone}
                            styleIconStatusProcessing={principal.styleIconStatusProcessing}
                            styleIconUpdate={principal.styleIconUpdate}
                            styleIconTrash={principal.styleIconTrash}
                        />
                    </View>
                    <Paginator
                        styleCont={principal.PaginatorCont}
                        styleNumber={principal.styleNumber}
                        styleText={principal.styleText}
                    />
                </ImageBackground>
            </View>
        </KeyboardAvoidingView>
    );
}
export default PrincipalPages;