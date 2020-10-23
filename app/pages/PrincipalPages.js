import React from 'react';
import {
    Text, View, ImageBackground, TouchableHighlight, Platform, KeyboardAvoidingView, TouchableWithoutFeedback
    , Keyboard
} from "react-native";
import principal from "../assets/styles/principalStyle";
import InputSearch from "../components/InputSearch";
import Paginator from "../components/Paginator";
import DataTable from "../components/dataTable"
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faPowerOff } from '@fortawesome/free-solid-svg-icons';

function PrincipalPages({navigation}) {
    const dataTable = [
        { key: "1", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "2", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "3", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "4", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "5", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "6", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "7", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "8", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "9", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "10", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "11", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "12", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "13", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "14", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "15", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "16", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "17", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "18", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "19", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "20", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "21", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "22", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "save" },
        { key: "23", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
        { key: "24", perso: "PERSONA APELLIDO XX.XXX.XXX", status: "processing" },
    ]
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS == "ios" ? "padding" : "height"}
            style={principal.container}
        >
            
                <View style={principal.bgGroundLight}>
                    <ImageBackground source={require("../assets/images/bgPrincipal.jpg")} style={principal.bgImage}>
                        <View style={principal.btnLogout}>
                    <TouchableHighlight onPress={() => navigation.navigate('LoginScreen')}>
                            <FontAwesomeIcon icon={faPowerOff} style={{color:"#ffffff"}} />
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
                                <TouchableHighlight>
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
                                dataTable={dataTable}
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