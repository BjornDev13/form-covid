import React, { useState, useEffect } from 'react';
import { Text, View, TextInput } from 'react-native';
import Form from "../../assets/styles/formStyle"
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
function StepFive(props) {
    const [display, setDisplay] = useState('none');
    const [tipoExamen, setTipoExamen] = useState('');
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [fechaPrint, setFechaPrint] = useState('');
    const DisplayData = Platform.OS === 'ios' ? 'spinner' : 'calendar';
    const {
        functionSetTipoExamen,
        functionSetFechaTomaMuestra,
        functionSetCodigoBarra,
        functionSetObservaciones
    } = props;
    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        var dd = String(selectedDate.getDate()).padStart(2, '0');
        var mm = String(selectedDate.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = selectedDate.getFullYear();
        setFechaPrint(dd + '/' + mm + '/' + yyyy);
        functionSetFechaTomaMuestra(fechaPrint);
    };
    const showDatepicker = () => {
        setShow(true);
    };
    useEffect(() => {
        if (props.currentStep === 5) {
            setDisplay('flex')
        } else {
            setDisplay('none');
        }
    }, [props.currentStep])
    return (
        <View style={[Form.Form, { display: display }]}>
            <View style={Form.FormHead}>
                <Text style={Form.FormHeadText}>
                    FORMULARIO DE MUESTRAS
                </Text>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>TIPO DE EXAMEN</Text>
                <Picker
                    prompt="Seleccione"
                    selectedValue={tipoExamen}
                    style={{ height: 50, width: "100%" }}
                    onValueChange={(itemValue, itemIndex) => {setTipoExamen(itemValue); functionSetTipoExamen(itemValue)}}
                >
                    <Picker.Item label="Tipo uno" value='uno' />
                    <Picker.Item label="Tipo dos" value='dos' />
                </Picker>
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>FECHA TOMA DE MUESTRA</Text>
                <TextInput
                    onFocus={showDatepicker}
                    defaultValue={fechaPrint}
                    style={Form.Input}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15,  marginBottom: 15}]}>
                <Text style={Form.InputLabel}>CÓDIGO DE BARRA</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetCodigoBarra(text)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15,  marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>OBSERVACIONES</Text>
                <TextInput
                    style={Form.Input}
                    onChangeText={text => functionSetObservaciones(text)}
                />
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
        </View>
    );
}

export default StepFive;