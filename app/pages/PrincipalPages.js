import React, { useEffect, useState } from 'react';
import {
    Text, View, ImageBackground, TouchableHighlight, Platform, KeyboardAvoidingView
} from "react-native";
import principal from "../assets/styles/principalStyle";
import InputSearch from "../components/InputSearch";
import Paginator from "../components/Paginator";
import DataTable from "../components/dataTable"
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faPowerOff } from '@fortawesome/free-solid-svg-icons';
import { database } from "../db/database"
function PrincipalPages({ navigation }) {
    const [data, setData] = useState([]);

    useEffect(() => {
        async function loadDataAsync() {
            try {
                await database.getFicha(setData);
            } catch (e) {
                console.warn(e);
            }
        }
        loadDataAsync();
    }, [])
    console.log(data)
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS == "ios" ? "padding" : "height"}
            style={principal.container}
        >
            <View style={principal.bgGroundLight}>
                <ImageBackground source={require("../assets/images/bgPrincipal.jpg")} style={principal.bgImage}>
                    <View style={principal.btnLogout}>
                        <TouchableHighlight onPress={() => navigation.navigate('LoginScreen')}>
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
                            dataTable={data}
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