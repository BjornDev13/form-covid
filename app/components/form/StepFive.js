import React, { useState, useEffect } from 'react';
import { Text, View } from 'react-native';
import Form from "../../assets/styles/formStyle"
function StepFive(props) {
    const [display, setDisplay] = useState('none');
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
        </View>
    );
}

export default StepFive;