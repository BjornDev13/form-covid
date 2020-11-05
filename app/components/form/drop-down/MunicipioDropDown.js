import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import React, {useEffect, useState, useContext} from 'react';
import { Text, View, TouchableHighlight, TextInput } from 'react-native';
import Form from '../../../assets/styles/dropDownStyle';
import { FlatList } from 'react-native-gesture-handler';
import municipioVal from '../../data-insert/municipio';
import {GlobalContext} from '../../../context/MyContext'
function MunicipioDropDown(props) {
    const gC = useContext(GlobalContext);
    const [wordToSearch, setWordSearch] = useState('');
    const [municipio, setMunicipio] = useState([]);
    const {setShow, functionSetMunicipio, setTextMunicipioFunc} = props;
    const setValor = (val, valText) => {
        functionSetMunicipio(val);
        setTextMunicipioFunc(valText);
        setShow();
    }
    const est = gC.estado;
    /**
     * ? filtramos dependiendo de la palabra
     */
    useEffect(() => {
        if (wordToSearch.length > 2) {
            const mu = municipioVal.filter(mcp => {
                const regex = new RegExp(wordToSearch, 'gi');
                return mcp.nombre.match(regex);
            })
            setMunicipio(mu)
        }else{
            setMunicipio(municipioVal)
        }
    },[wordToSearch])
    

    return (
        <View style={Form.MunicipioDropDown}>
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
               
            </View>
            <FlatList
            data={municipio}
            keyExtractor={item => item.id.toString()}
            renderItem={
                ({ item }) =>
                {
                    if (item.id_estado === est) {
                        return (
                            <TouchableHighlight onPress={() => setValor(item.id, item.nombre)} underlayColor='transparent'>
                                <View style={Form.ContStb}>
                                <Text style={Form.EstbText}>
                                    {item.nombre}
                                </Text>
                            </View>
                            </TouchableHighlight>
                        )
                    }
                }
            } />
        </View>
    );
}

export default MunicipioDropDown;