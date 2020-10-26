import React, { useState, useEffect } from 'react';
import { Text, View, Platform } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import Form from "../../assets/styles/formStyle";
import DateTimePicker from '@react-native-community/datetimepicker';

function StepOne(props) {
    const [display, setDisplay] = useState('flex');
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [fechaPrint, setFechaPrint] = useState('');

    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        var dd = String(selectedDate.getDate()).padStart(2, '0');
        var mm = String(selectedDate.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = selectedDate.getFullYear();
        setFechaPrint(dd + '/' + mm + '/' + yyyy)
    };
    const DisplayData = Platform.OS === 'ios' ? 'spinner' : 'calendar'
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
            <View style={[Form.InputContOne, { marginTop: 15, }]}>
                <Text style={Form.InputLabel}>NUMERO DE FICHA</Text>
                <TextInput
                    style={Form.Input}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, }]}>
                <Text style={Form.InputLabel}>FECHA ELABORACIÓN</Text>
                <TextInput
                    onFocus={showDatepicker}
                    defaultValue={fechaPrint}
                    style={Form.Input}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>ESTABLECIMIENTO DE SALUD</Text>
                <TextInput
                    style={Form.Input}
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

export default StepOne;