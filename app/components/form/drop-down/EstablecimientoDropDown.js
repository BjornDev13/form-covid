import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch, faTimes } from '@fortawesome/free-solid-svg-icons';
import React, {useState} from 'react';
import { Text, View, TouchableHighlight, TextInput } from 'react-native';
import Form from '../../../assets/styles/dropDownStyle';
import { FlatList } from 'react-native-gesture-handler';
function EstablecimientoDropDown(props) {
    const [wordSearch, setWordSearch] = useState('');
    const dataEst = [
        {idestablecimiento:1, nombre:'Estabalecimiento 1', parroquia:2},
        {idestablecimiento:2, nombre:'Estabalecimiento 2', parroquia:2},
        {idestablecimiento:3, nombre:'Estabalecimiento 3', parroquia:2},
        {idestablecimiento:4, nombre:'Estabalecimiento 4', parroquia:2},
        {idestablecimiento:5, nombre:'Estabalecimiento 5', parroquia:2},
        {idestablecimiento:6, nombre:'Estabalecimiento 6', parroquia:2},
        {idestablecimiento:7, nombre:'Estabalecimiento 7', parroquia:2},
        {idestablecimiento:8, nombre:'Estabalecimiento 8', parroquia:2},
        {idestablecimiento:9, nombre:'Estabalecimiento 9', parroquia:2},
        {idestablecimiento:10, nombre:'Estabalecimiento 10', parroquia:2},
        {idestablecimiento:11, nombre:'Estabalecimiento 11', parroquia:2},
        {idestablecimiento:12, nombre:'Estabalecimiento 12', parroquia:2},
        {idestablecimiento:13, nombre:'Estabalecimiento 112', parroquia:2},
        {idestablecimiento:52, nombre:'Estabalecimiento 2s', parroquia:2},
        {idestablecimiento:83, nombre:'Estabalecimiento 3d', parroquia:2},
        {idestablecimiento:884, nombre:'Estabalecimiento 4f', parroquia:2},
        {idestablecimiento:555, nombre:'Estabalecimiento 5f', parroquia:2},
        {idestablecimiento:966, nombre:'Estabalecimiento 6f', parroquia:2},
        {idestablecimiento:6637, nombre:'Estabalecimiento 7f', parroquia:2},
        {idestablecimiento:6458, nombre:'Estabalecimiento 8f', parroquia:2},
        {idestablecimiento:561459, nombre:'Estabalecimiento f9', parroquia:2},
        {idestablecimiento:6510, nombre:'Estabalecimiento f10', parroquia:2},
        {idestablecimiento:6511, nombre:'Estabalecimiento 1f1', parroquia:2},
        {idestablecimiento:9912, nombre:'Estabalecimiento 1f2', parroquia:2},
    ]
    const {setShow, functionSetEstSalud, setTextEstbFunc} = props;
    const setValor = (val, valText) => {
        functionSetEstSalud(val)
        setTextEstbFunc(valText)
        setShow();
        
    }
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
                placeholder='Buscar' />
                <TouchableHighlight  underlayColor='transparent' style={Form.btnSearch}>
                    <View >
                        <Text>
                            <FontAwesomeIcon icon={faSearch} style={{color:"#FFFFFF"}} />
                        </Text>
                    </View>
                </TouchableHighlight>
            </View>
            <FlatList
            data={dataEst}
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