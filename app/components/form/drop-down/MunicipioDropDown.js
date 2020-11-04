import React from 'react';
import { Text, View, Button } from 'react-native';
import Form from '../../../assets/styles/formStyle';
function MunicipioDropDown(props) {
    const {setShow} = props;
    return (
        <View style={Form.MunicipioDropDown}>
            <Text>
            MunicipioDropDown
            </Text>
            <Button onPress={setShow} title="close" />
        </View>
    );
}

export default MunicipioDropDown;