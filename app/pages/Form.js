import React, { useEffect, useState } from 'react';
import {
    View, Text,
    TouchableHighlight,
    ScrollView,
    Dimensions
} from 'react-native';
import FormStyle from "../assets/styles/formStyle";
import PaginatorStepForm from '../components/form/PaginatorStepForm';
import StepOne from '../components/form/StepOne';
import StepTwoA from '../components/form/StepTwoA';
import StepThreeA from '../components/form/StepThreeA';
import StepFourA from '../components/form/StepFourA';
import StepFive from '../components/form/StepFive';
import Success from '../components/form/Success'
const height = Dimensions.get("window").height;
function Form({navigation}) {
    const [contBtnJustify, setContBtnJustify] = useState('center')
    const [btnBackActive, setBtnBackActive] = useState('none');
    const [btnNextActive, setBtnNextActive] = useState('flex');
    const [widthBtnNext, setWidthBtnNext] = useState(360);
    const [step, setStep] = useState(1);
    const [textBtnNext, setTextBtnNext] = useState('Siguiente')
    /**
     * ? this method set the  value of step add one more 
     * ? set the width of the btns and change the display
     */
    const nextStep = () => {
        setStep(step + 1);
    }
    const backStep = () => {
        setStep(step - 1);
    }
    useEffect(() => {
        if (step > 1) {
            setContBtnJustify('space-between')
            setBtnBackActive('flex')
            setWidthBtnNext(180)
        } else {
            setContBtnJustify('center')
            setBtnBackActive('none')
            setWidthBtnNext(340)
        }

        if (step === 5) {
            setTextBtnNext('Guardar')
        } else {
            setTextBtnNext('Siguiente')
        }

        /* if (step > 5) {
            setBtnBackActive('none');
            setBtnNextActive('none');
        } */
    }, [step])
    return (
        <View style={[FormStyle.container, { height: height }]}>
            <PaginatorStepForm CurrentState={step} />
            <View style={[FormStyle.formContent, { height: height }]}>
                <ScrollView style={{ width: "100%", height: height }}>
                    <StepOne currentStep={step} />
                    <StepTwoA currentStep={step} />
                    <StepThreeA currentStep={step} />
                    <StepFourA currentStep={step} />
                    <StepFive currentStep={step} />
                    <Success currentStep={step} />
                </ScrollView>
            </View>
            {step < 6 && (
                <View style={[FormStyle.contButtons, { justifyContent: contBtnJustify }]}>
                <TouchableHighlight onPress={backStep} underlayColor='transparent'>
                    <View style={[FormStyle.btnBack, { width: 180, display: btnBackActive }]}>
                        <Text style={FormStyle.btnBackText}>Regresar</Text>
                    </View>
                </TouchableHighlight>
                <TouchableHighlight onPress={nextStep} underlayColor='transparent'>
                    <View style={[FormStyle.btnNext, { width: widthBtnNext, display: btnNextActive }]}>
                        <Text style={FormStyle.btnNextText}>{textBtnNext}</Text>
                    </View>
                </TouchableHighlight>
            </View>
            )}
            {step > 5 && (
                <View style={[FormStyle.contButtons, { justifyContent: "center" }]}>
                    <TouchableHighlight onPress={nextStep} underlayColor='transparent'  onPress={() => navigation.navigate('PrincipalPages')}>
                    <View style={[FormStyle.btnNext, { width: 360, display: "flex" }]}>
                        <Text style={FormStyle.btnNextText}>Ok</Text>
                    </View>
                </TouchableHighlight>
                </View>
            )}
        </View>
    );
}

export default Form;