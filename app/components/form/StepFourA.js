import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import Form from "../../assets/styles/formStyle"
function StepFourA(props) {
    const [display, setDisplay] = useState('none');
    useEffect(() => {
        if (props.currentStep === 4) {
            setDisplay('flex')
        } else {
            setDisplay('none');
        }
    }, [props.currentStep])
    return (
        <View style={[Form.Form, { display: display }]}>
            <View style={Form.FormHead}>
                <Text style={Form.FormHeadText}>
                    EMBARAZADAS
            </Text>
            </View>
        </View>
    );
}

export default StepFourA;