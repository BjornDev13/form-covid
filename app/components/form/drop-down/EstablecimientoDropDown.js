import React from 'react';
import { Text, View, Button } from 'react-native';
import Form from '../../../assets/styles/formStyle';
function EstablecimientoDropDown(props) {
    const {setShow} = props;
    return (
        <View style={Form.EstablecimientoDropDown}>
            <Text>
                Establecimiento
            </Text>
            <Button onPress={setShow} title="close" />
        </View>
    );
}

export default EstablecimientoDropDown;