import React, { useState, useEffect, useContext } from 'react';
import { Text, View, Platform } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import Form from "../../assets/styles/formStyle";
import DateTimePicker from '@react-native-community/datetimepicker';
import DropDownPicker from 'react-native-dropdown-picker';
function StepOne(props) {
    const {functionSetNroFicha,
        functionSetFechaElaboracion,
        functionSetEstSalud} = props;
    const [display, setDisplay] = useState('flex');
    const [date, setDate] = useState(new Date());
    const [show, setShow] = useState(false);
    const [fechaPrint, setFechaPrint] = useState('');
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([{ label: 'Seleccione', value: '', selected: true },
    { label: 'Item 2', value: 'item2' },]);
    let controller;
    const DisplayData = Platform.OS === 'ios' ? 'spinner' : 'calendar'
    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShow(Platform.OS === 'ios');
        setDate(currentDate);
        var dd = String(selectedDate.getDate()).padStart(2, '0');
        var mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
        var yyyy = selectedDate.getFullYear();
        setFechaPrint(dd + '/' + mm + '/' + yyyy)
    };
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
            <View style={[Form.InputContOne, { marginTop: 15,  marginBottom: 15 }]}>
    <Text style={Form.InputLabel}>NUMERO DE FICHA</Text>
                    <TextInput
                        style={Form.Input}
                        onChangeText={text => functionSetNroFicha(text)}
                    />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15,  marginBottom: 15 }]}>
                <Text style={Form.InputLabel}>FECHA ELABORACIÓN</Text>
                <TextInput
                    onFocus={showDatepicker}
                    defaultValue={fechaPrint}
                    style={Form.Input}
                    onChangeText={text => functionSetFechaElaboracion(text)}
                />
            </View>
            <View style={[Form.InputContOne, { marginTop: 15, marginBottom: 350 }]}>
                <Text style={Form.InputLabel}>ESTABLECIMIENTO DE SALUD</Text>
                <DropDownPicker
                    items={items}
                    style={Form.DropDown}
                    containerStyle={Form.DropDownContainer}
                    controller={instance => controller = instance}
                    onChangeList={(items, callback) => {
                        new Promise((resolve, reject) => resolve(setItems(items)))
                            .then(() => callback())
                            .catch(() => { });
                    }}
                    searchable={true}
                    searchablePlaceholder="Search for an item"
                    searchablePlaceholderTextColor="gray"
                    defaultValue={value}
                    onChangeItem={item => setValue(item.value)}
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