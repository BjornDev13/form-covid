import React from 'react';
import { Text, View, Button } from 'react-native';
import Form from '../../assets/styles/formStyle';
function MyDropDown(props) {
    const {setShow} = props;
    return (
        <View style={Form.MyDropDownCont}>
            <Text>
                DropDown
            </Text>
            <Button onPress={setShow} title="close" />
        </View>
    );
}

export default MyDropDown;