import React, { useState, useEffect } from 'react';
import { Text, View } from 'react-native';
import Form from "../../assets/styles/formStyle"
function StepThreeA(props) {
    const [display, setDisplay] = useState('none');
    useEffect(() => {
        if (props.currentStep === 3) {
            setDisplay('flex')
        } else {
            setDisplay('none');
        }
    }, [props.currentStep])
    return (
        <View style={[Form.Form, { display: display }]}>
            <View style={Form.FormHead}>
                <Text style={Form.FormHeadText}>
                    ANTECEDENTES EPIDEMIOLÓGICOS
            </Text>
            </View>
        </View>
    );
}

export default StepThreeA;