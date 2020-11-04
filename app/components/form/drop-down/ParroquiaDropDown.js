import React from 'react';
import { Text, View, Button } from 'react-native';
import Form from '../../../assets/styles/formStyle';
function ParroquiaDropDown(props) {
    const {setShow} = props;
    return (
        <View style={Form.ParroquiaDropDown}>
            <Text>
            ParroquiaDropDown
            </Text>
            <Button onPress={setShow} title="close" />
        </View>
    );
}

export default ParroquiaDropDown;