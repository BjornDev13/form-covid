import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import React, {useEffect, useState} from 'react';
import { Text, View, TouchableHighlight, TextInput } from 'react-native';
import Form from '../../../assets/styles/dropDownStyle';
import { FlatList } from 'react-native-gesture-handler';
import establecimiento from '../../data-insert/establecimiento'
function EstablecimientoDropDown(props) {
    const [wordSearch, setWordSearch] = useState('');
    const [est, setEst] = useState([]);
    const {setShow, functionSetEstSalud, setTextEstbFunc} = props;
    const setValor = (val, valText) => {
        functionSetEstSalud(val)
        setTextEstbFunc(valText)
        setShow();
    }

    /**
     * ? filtramos
     */
    useEffect(() => {
        if (wordSearch.length > 4) {
            const d = establecimiento.filter(est => {
                const regex = new RegExp(wordSearch, 'gi');
                return est.nombre.match(regex);
            })
            setEst(d)
        }else{
            setEst([])
        }
    },[wordSearch])

    return (
        <View style={Form.EstablecimientoDropDown}>
            <View style={Form.ContBtnClose}>
                <TouchableHighlight onPress={setShow} underlayColor='transparent'>
                    <View style={Form.btnCloseModalDrop}>
                        <Text>
                            <FontAwesomeIcon icon={faTimes} style={{color:"#FFFFFF"}} />
                        </Text>
                    </View>
                </TouchableHighlight>
            </View>
            <View style={Form.inputSearchCont}>
                <TextInput
                style={Form.inputSearch}
                placeholder='Buscar'
                onChangeText={text => setWordSearch(text)} />
                <TouchableHighlight  underlayColor='transparent' style={Form.btnSearch}>
                    <View >
                        <Text>
                            <FontAwesomeIcon icon={faSearch} style={{color:"#FFFFFF"}} />
                        </Text>
                    </View>
                </TouchableHighlight>
            </View>
            <FlatList
            data={est}
            keyExtractor={item => item.idestablecimiento.toString()}
            renderItem={
                ({ item }) =>
                <TouchableHighlight onPress={() => setValor(item.idestablecimiento, item.nombre)} underlayColor='transparent'>
                    <View style={Form.ContStb}>
                    <Text style={Form.EstbText}>
                        {item.nombre}
                    </Text>
                </View>
                </TouchableHighlight>
            } />
        </View>
    );
}

export default EstablecimientoDropDown;