import React, { useState, useEffect } from 'react';
import { Text, View, TextInput } from 'react-native';
import Form from "../../assets/styles/formStyle";
import DropDownPicker from 'react-native-dropdown-picker';
import { Picker } from '@react-native-picker/picker';


function stepTwoA(props) {
    const [selectedValueOne, setSelectedValueOne] = useState("No");
    const [selectedValueTwo, setSelectedValueTwo] = useState("V");
    const [selectedValueThree, setSelectedValueThree] = useState("C");
    const [selectedValueFour, setSelectedValueFour] = useState("V");
    const [display, setDisplay] = useState('none');
    const [valueEstado, setValueEstado] = useState(null);
    const [itemsEstado, setItemsEstado] = useState([]);
    const [valueMunicipio, setValueMunicipio] = useState(null);
    const [itemsMunicipio, setItemsMunicipio] = useState([]);
    const [valueParroquia, setValueParroquia] = useState(null);
    const [itemsParroquia, setItemsParroquia] = useState([]);
    const [valueOcupacion, setValueOcupacion] = useState(null);
    const [itemsOcupacion, setItemsOcupacion] = useState([]);
    let controller;
    useEffect(() => {
        if (props.currentStep === 2) {
            setDisplay('flex')
        } else {
            setDisplay('none');
        }


    }, [props.currentStep])
    return (
        <View style={[Form.Form, { display: display }]}>
            <View style={Form.FormHead}>
                <Text style={Form.FormHeadText}>
                    DATOS PERSONALES
                    </Text>
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>¿NIÑO NO CEDULADO?</Text>
                    <Picker
                        prompt="Seleccione"
                        selectedValue={selectedValueOne}
                        style={{ height: 50, width: "100%" }}
                        onValueChange={(itemValue, itemIndex) => setSelectedValueOne(itemValue)}
                    >
                        <Picker.Item label="No" value={false} />
                        <Picker.Item label="Si" value={true} />
                    </Picker>
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>NACIONALIDAD</Text>
                    <Picker
                        prompt="Seleccione"
                        selectedValue={selectedValueTwo}
                        style={{ height: 50, width: "100%" }}
                        onValueChange={(itemValue, itemIndex) => setSelectedValueTwo(itemValue)}
                    >
                        <Picker.Item label="V" value='V' />
                        <Picker.Item label="E" value='E' />
                    </Picker>
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>TIPO DOCUMENTO</Text>
                <Picker
                    prompt="Seleccione"
                    selectedValue={selectedValueThree}
                    style={{ height: 50, width: "100%" }}
                    onValueChange={(itemValue, itemIndex) => setSelectedValueThree(itemValue)}
                >
                    <Picker.Item label="Cedula" value='C' />
                    <Picker.Item label="Pasaporte" value='P' />
                </Picker>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>CEDULA</Text>
                <TextInput
                    style={Form.Input}
                />
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>PRIMER NOMBRE</Text>
                    <TextInput
                        style={Form.Input}
                    />
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>SEGUNDO NOMBRE</Text>
                    <TextInput
                        style={Form.Input}
                    />
                </View>
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>PRIMER APELLIDO</Text>
                    <TextInput
                        style={Form.Input}
                    />
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>SEGUNDO APELLIDO</Text>
                    <TextInput
                        style={Form.Input}
                    />
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>ESTADO</Text>
                <DropDownPicker
                    items={itemsEstado}
                    style={Form.DropDown}
                    containerStyle={Form.DropDownContainer}
                    controller={instance => controller = instance}
                    onChangeList={(items, callback) => {
                        new Promise((resolve, reject) => resolve(setItemsEstado(items)))
                            .then(() => callback())
                            .catch(() => { });
                    }}
                    searchable={true}
                    searchablePlaceholder="Search for an item"
                    searchablePlaceholderTextColor="gray"
                    defaultValue={valueEstado}
                    onChangeItem={item => setValueEstado(item.value)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>MUNICIPIO</Text>
                <DropDownPicker
                    items={itemsMunicipio}
                    style={Form.DropDown}
                    containerStyle={Form.DropDownContainer}
                    controller={instance => controller = instance}
                    onChangeList={(items, callback) => {
                        new Promise((resolve, reject) => resolve(setItemsMunicipio(items)))
                            .then(() => callback())
                            .catch(() => { });
                    }}
                    searchable={true}
                    searchablePlaceholder="Search for an item"
                    searchablePlaceholderTextColor="gray"
                    defaultValue={valueMunicipio}
                    onChangeItem={item => setValueMunicipio(item.value)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>PARROQUIA</Text>
                <DropDownPicker
                    items={itemsParroquia}
                    style={Form.DropDown}
                    containerStyle={Form.DropDownContainer}
                    controller={instance => controller = instance}
                    onChangeList={(items, callback) => {
                        new Promise((resolve, reject) => resolve(setItemsParroquia(items)))
                            .then(() => callback())
                            .catch(() => { });
                    }}
                    searchable={true}
                    searchablePlaceholder="Search for an item"
                    searchablePlaceholderTextColor="gray"
                    defaultValue={valueParroquia}
                    onChangeItem={item => setValueParroquia(item.value)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>URB/SECTOR/ZONA INDUSTRIAL</Text>
                <TextInput
                    style={Form.Input}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>AV/CARRETERA/CALLE/ESQUINA/VEREDA</Text>
                <TextInput
                    style={Form.Input}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>CASA/EDIF/QUINTA/GALPON</Text>
                <TextInput
                    style={Form.Input}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>PISO/PLANTA/LOCAL</Text>
                <TextInput
                    style={Form.Input}
                />
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>TELÉFONO CELULAR</Text>
                    <TextInput
                        style={Form.Input}
                    />
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>TELEFONO DE HABITACIÓN</Text>
                    <TextInput
                        style={Form.Input}
                    />
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>OCUPACION</Text>
                <DropDownPicker
                    items={itemsOcupacion}
                    style={Form.DropDown}
                    containerStyle={Form.DropDownContainer}
                    controller={instance => controller = instance}
                    onChangeList={(items, callback) => {
                        new Promise((resolve, reject) => resolve(setItemsOcupacion(items)))
                            .then(() => callback())
                            .catch(() => { });
                    }}
                    searchable={true}
                    searchablePlaceholder="Search for an item"
                    searchablePlaceholderTextColor="gray"
                    defaultValue={valueOcupacion}
                    onChangeItem={item => setValueOcupacion(item.value)}
                />
            </View>
            {selectedValueOne && (
                <>
                    <View style={Form.FormSubHead}>
                        <Text style={Form.FormSubHeadText}>
                            DATOS DEL REPRESENTANTE
                        </Text>
                    </View>
                    <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                        <Text style={Form.InputLabel}>NACIONALIDAD</Text>
                        <Picker
                            prompt="Seleccione"
                            selectedValue={selectedValueFour}
                            style={{ height: 50, width: "100%" }}
                            onValueChange={(itemValue, itemIndex) => setSelectedValueFour(itemValue)}
                        >
                            <Picker.Item label="V" value='V' />
                            <Picker.Item label="E" value='E' />
                        </Picker>
                    </View>
                    <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                        <Text style={Form.InputLabel}>CEDULA</Text>
                        <TextInput
                            style={Form.Input}
                        />
                    </View>
                    <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 25 }]}>
                        <Text style={Form.InputLabel}>NOMBRE COMPLETO</Text>
                        <TextInput
                            style={Form.Input}
                        />
                    </View>
                </>
            )}
        </View>
    );
}
export default stepTwoA;