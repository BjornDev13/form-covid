import React from 'react';
import { Text, View, Button } from 'react-native';
import Form from '../../../assets/styles/formStyle';
function OcupacionDropDown(props) {
    const {setShow} = props;
    return (
        <View style={Form.OcupacionDropDown}>
            <Text>
                OcupacionDropDown
            </Text>
            <Button onPress={setShow} title="close" />
        </View>
    );
}

export default OcupacionDropDown;