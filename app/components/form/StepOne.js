import React, { useState, useEffect } from 'react';
import { Text, View, Platform } from 'react-native';
import { TextInput, TouchableHighlight } from 'react-native-gesture-handler';
import Form from "../../assets/styles/formStyle";
import DateTimePicker from '@react-native-community/datetimepicker';
import MyModal from './MyModal';
import EstablecimientoDropDown from './drop-down/EstablecimientoDropDown'
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch, faCalendar } from '@fortawesome/free-solid-svg-icons';
function StepOne(props) {
    const { functionSetNroFicha,
        functionSetFechaElaboracion,
        functionSetEstSalud, estSalud, fechaElaboracion } = props;
    const [display, setDisplay] = useState('flex');
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [textEstb, setTextEstb] = useState('seleccione una');
    const [modalVisible, setModalVisible] = useState(false);
    const DisplayData = Platform.OS === 'ios' ? 'spinner' : 'calendar'
    const setTextEstbFunc = (val) => {
        setTextEstb(val)
    }
    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        var dd = String(selectedDate.getDate()).padStart(2, '0');
        var mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
        var yyyy = selectedDate.getFullYear();
        functionSetFechaElaboracion(dd + '-' + mm + '-' + yyyy)
    };
    const toggleDropDown = () => {
        setModalVisible(!modalVisible);
    }
    const showDatepicker = () => {
        setShow(true);
    };
    useEffect(() => {
        if (props.currentStep > 1) {
            setDisplay('none')
        } else {
            setDisplay('flex');
        }
    }, [props.currentStep])

    return (
        <View style={[Form.Form, { display: display }]}>
            <View style={Form.FormHead}>
                <Text style={Form.FormHeadText}>
                    NOTIFICACIÓN
                </Text>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>NUMERO DE FICHA</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetNroFicha(text)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>FECHA ELABORACIÓN</Text>
                <View style={Form.InputAndBtnSearch}>
                    <TextInput
                        style={Form.InputAndButton}
                        editable={false}
                        defaultValue={fechaElaboracion}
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
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>ESTABLECIMIENTO DE SALUD</Text>
                <View style={Form.InputAndBtnSearch}>
                    <TextInput
                        style={Form.InputAndButton}
                        editable={false}
                        defaultValue={textEstb}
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
                <EstablecimientoDropDown 
                setShow={toggleDropDown} 
                functionSetEstSalud={functionSetEstSalud} 
                setTextEstbFunc={setTextEstbFunc}/>
            </MyModal>
        </View>
    );
}



export default StepOne;