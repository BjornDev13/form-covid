import React, { useState, useEffect } from 'react';
import { Text, View, TextInput, TouchableHighlight } from 'react-native';
import Form from "../../assets/styles/formStyle";
import DropDownPicker from 'react-native-dropdown-picker';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch, faCalendar } from '@fortawesome/free-solid-svg-icons';
import MyModal from './MyModal';
import OcupacionDropDown from './drop-down/OcupacionDropDown';
import MunicipioDropDown from './drop-down/MunicipioDropDown'
import ParroquiaDropDown from './drop-down/ParroquiaDropDown';
function stepTwoA(props) {
    const [display, setDisplay] = useState('none');
    const [sexo, setSexo] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [modalVisibleTwo, setModalVisibleTwo] = useState(false);
    const [modalVisibleThree, setModalVisibleThree] = useState(false);
    const [selectedValueOne, setSelectedValueOne] = useState("No");
    const [showDataPadres, setShowDataPadre] = useState(false);
    const [selectedValueTwo, setSelectedValueTwo] = useState("V");
    const [selectedValueThree, setSelectedValueThree] = useState("C");
    const [selectedValueFour, setSelectedValueFour] = useState("V");
    const [valueEstado, setValueEstado] = useState(null);
    const [itemsEstado, setItemsEstado] = useState([]);
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const DisplayData = Platform.OS === 'ios' ? 'spinner' : 'calendar';
    let controller;
    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        var dd = String(selectedDate.getDate()).padStart(2, '0');
        var mm = String(selectedDate.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = selectedDate.getFullYear();
        functionSetFechaNacimiento(dd + '/' + mm + '/' + yyyy)
    };
    const toggleDropDown = () => {
        setModalVisible(!modalVisible);
    }
    const toggleDropDownTwo = () => {
        setModalVisibleTwo(!modalVisibleTwo);
    }
    const toggleDropDownThree = () => {
        setModalVisibleThree(!modalVisibleThree);
    }
    const ninioCeduladoSetValues = itemValue => {
        setSelectedValueOne(itemValue);
        functionSetNinioCdulado(itemValue);
        setShowDataPadre(itemValue)
    }
    const showDatepicker = () => {
        setShow(true);
    };
    useEffect(() => {
        if (props.currentStep === 2) {
            setDisplay('flex')
        } else {
            setDisplay('none');
        }
    }, [props.currentStep]);
    const { functionSetNinioCdulado, functionSetNacionalidad, functionSetTipoDocumento, functionSetCedula,
        functionSetPrimerNombre, functionSetSegundoNombre, functionSetPrimerApellido, functionSetSegundoApellido,
        functionSetSexo, functionSetFechaNacimiento, functionSetEdad, ocupacion,
        estado, municipio, parroquia, fechaNacimiento,
        functionSetEstado, functionSetMunicipio, functionSetParroquia,
        functionSetZonaIndustrial, functionSetAvenidaCalle, functionSetCasaEdificio, functionSetPisoPlanta,
        functionSetTlf, functionSetTlfHabitacion, functionSetOcupacion,
        functionSetNacionalidadRepresentante, functionSetCedulaRepresentante, functionSetNombreRepresentante } = props;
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
                        onValueChange={(itemValue, itemIndex) => { ninioCeduladoSetValues(itemValue) }}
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
                        onValueChange={(itemValue, itemIndex) => { setSelectedValueTwo(itemValue); functionSetNacionalidad(itemValue) }}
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
                    onValueChange={(itemValue, itemIndex) => { setSelectedValueThree(itemValue); functionSetTipoDocumento(itemValue) }}
                >
                    <Picker.Item label="Cedula" value='C' />
                    <Picker.Item label="Pasaporte" value='P' />
                </Picker>
            </View>
            {selectedValueThree === 'C' ?
                (<View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>CEDULA</Text>
                    <TextInput
                        onChangeText={text => functionSetCedula(text)}
                        style={Form.Input}
                    />
                </View>) :
                (<View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>PASAPORTE</Text>
                    <TextInput
                        onChangeText={text => functionSetPasaporte(text)}
                        style={Form.Input}
                    />
                </View>)
            }
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>PRIMER NOMBRE</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetPrimerNombre(text)}
                    />
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>SEGUNDO NOMBRE</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetSegundoNombre(text)}
                    />
                </View>
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>PRIMER APELLIDO</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetPrimerApellido(text)}
                    />
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>SEGUNDO APELLIDO</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetSegundoApellido(text)}
                    />
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>SEXO</Text>
                <Picker
                    prompt="Seleccione"
                    selectedValue={sexo}
                    style={{ height: 50, width: "100%" }}
                    onValueChange={(itemValue, itemIndex) => { setSexo(itemValue); functionSetSexo(itemValue) }}
                >
                    <Picker.Item label="F" value='F' />
                    <Picker.Item label="M" value='M' />
                </Picker>
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>FECHA NACIMIENTO</Text>
                    <View style={Form.InputAndBtnSearch}>
                        <TextInput
                            style={[Form.InputAndButton, {width:"80%"}]}
                            editable={false}
                            defaultValue={fechaNacimiento}
                        />
                        <TouchableHighlight onPress={showDatepicker} underlayColor='transparent'>
                            <View style={Form.BtnSeaerchInput}>
                                <Text style={{ color: '#FFFFFF' }}>
                                    <FontAwesomeIcon icon={faCalendar} style={{ color: '#FFFFFF' }} />
                                </Text>
                            </View>
                        </TouchableHighlight>
                    </View>
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>EDAD</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetEdad(text)}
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
                <View style={Form.InputAndBtnSearch}>
                    <TextInput
                        style={Form.InputAndButton}
                        editable={false}
                        defaultValue={municipio}
                    />
                    <TouchableHighlight onPress={toggleDropDownTwo} underlayColor='transparent'>
                        <View style={Form.BtnSeaerchInput}>
                            <Text style={{ color: '#FFFFFF' }}>
                                <FontAwesomeIcon icon={faSearch} style={{ color: '#FFFFFF' }} />
                            </Text>
                        </View>
                    </TouchableHighlight>
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>PARROQUIA</Text>
                <View style={Form.InputAndBtnSearch}>
                    <TextInput
                        style={Form.InputAndButton}
                        editable={false}
                        defaultValue={parroquia}
                    />
                    <TouchableHighlight onPress={toggleDropDownThree} underlayColor='transparent'>
                        <View style={Form.BtnSeaerchInput}>
                            <Text style={{ color: '#FFFFFF' }}>
                                <FontAwesomeIcon icon={faSearch} style={{ color: '#FFFFFF' }} />
                            </Text>
                        </View>
                    </TouchableHighlight>
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>URB/SECTOR/ZONA INDUSTRIAL</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetZonaIndustrial(text)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>AV/CARRETERA/CALLE/ESQUINA/VEREDA</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetAvenidaCalle(text)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>CASA/EDIF/QUINTA/GALPON</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetCasaEdificio(text)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>PISO/PLANTA/LOCAL</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetPisoPlanta(text)}
                />
            </View>
            <View style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>TELÉFONO CELULAR</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetTlf(text)}
                    />
                </View>
                <View style={[Form.InputContTwo, { marginTop: 15, marginBottom: 15 }]}>
                    <Text style={Form.InputLabel}>TELEFONO DE HABITACIÓN</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetTlfHabitacion(text)}
                    />
                </View>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>OCUPACION</Text>
                <View style={Form.InputAndBtnSearch}>
                    <TextInput
                        style={Form.InputAndButton}
                        editable={false}
                        defaultValue={ocupacion}
                    />
                    <TouchableHighlight onPress={toggleDropDown} underlayColor='transparent'>
                        <View style={Form.BtnSeaerchInput}>
                            <Text style={{ color: '#FFFFFF' }}>
                                <FontAwesomeIcon icon={faSearch} style={{ color: '#FFFFFF' }} />
                            </Text>
                        </View>
                    </TouchableHighlight>
                </View>
            </View>
            {showDataPadres ? (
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
                            onValueChange={(itemValue, itemIndex) => { setSelectedValueFour(itemValue); functionSetNacionalidadRepresentante(itemValue) }}
                        >
                            <Picker.Item label="V" value='V' />
                            <Picker.Item label="E" value='E' />
                        </Picker>
                    </View>
                    <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                        <Text style={Form.InputLabel}>CEDULA</Text>
                        <TextInput
                            style={Form.Input}
                            onChangeText={text => functionSetCedulaRepresentante(text)}
                        />
                    </View>
                    <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 25 }]}>
                        <Text style={Form.InputLabel}>NOMBRE COMPLETO</Text>
                        <TextInput
                            style={Form.Input}
                            onChangeText={text => functionSetNombreRepresentante(text)}
                        />
                    </View>
                </>
            ) : (null)}
            {show && (
                <DateTimePicker
                    testID="dateTimePicker"
                    value={date}
                    mode={'data'}
                    display={DisplayData}
                    onChange={onChange}
                />
            )}
            <MyModal
                modalVisible={modalVisible}
            >
                <OcupacionDropDown setShow={toggleDropDown} />
            </MyModal>
            <MyModal
                modalVisible={modalVisibleTwo}
            >
                <MunicipioDropDown setShow={toggleDropDownTwo} />
            </MyModal>
            <MyModal
                modalVisible={modalVisibleThree}
            >
                <ParroquiaDropDown setShow={toggleDropDownThree} />
            </MyModal>
        </View>
    );
}
export default stepTwoA;