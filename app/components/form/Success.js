import React, {useState, useEffect} from 'react';
import { Text, View } from 'react-native';

function Success(props) {
    const [display, setDisplay] = useState('none');
    useEffect(()=>{
        if (props.currentStep === 6) {
            setDisplay('flex')
        }else {
            setDisplay('none');
        }
    }, [props.currentStep])
    return (
        <View style={{display:display}}>
            <Text>
                Successfuly
            </Text>
        </View>
    );
}

export default Success;