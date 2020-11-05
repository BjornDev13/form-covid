import React, { useEffect, useState, useContext } from 'react';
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
import Success from '../components/form/Success';
import Buttons from '../components/form/Buttons';
import { database } from "../db/database"
import { GlobalContext } from '../context/MyContext'
const height = Dimensions.get("window").height;
function Form({ navigation }) {
    const gC = useContext(GlobalContext);
    const [contBtnJustify, setContBtnJustify] = useState('center')
    const [btnBackActive, setBtnBackActive] = useState('none');
    const [btnNextActive, setBtnNextActive] = useState('flex');
    const [widthBtnNext, setWidthBtnNext] = useState(360);
    const [step, setStep] = useState(1);
    /**
     * ! values of form
     */
    /**
     * * BEGIN NOTIFICACION
     * TODO !change the value by userId
     */
    const [userId, setUserId] = useState(gC.idUsers)
    const [statusSend, setStatusSend] = useState('processing');
    const [nroFicha, setNroFicha] = useState('');
    const [fechaElaboracion, setFechaElaboracion] = useState('');
    const [estSalud, setEstSalud] = useState('');
    const [ninioCdulado, setNinioCdulado] = useState(false);
    const [nacionalidad, setNacionalidad] = useState('');
    const [tipoDocumento, setTipoDocumento] = useState('');
    const [cedula, setCedula] = useState('');
    const [pasaporte, setPasaporte] = useState('');
    const [primerNombre, setPrimerNombre] = useState('');
    const [segundoNombre, setSegundoNombre] = useState('');
    const [primerApellido, setPrimerApellido] = useState('');
    const [segundoApellido, setSegundoApellido] = useState('');
    const [sexo, setSexo] = useState('');
    const [fechaNacimiento, setFechaNacimiento] = useState('');
    const [edad, setEdad] = useState(0);
    const [estado, setEstado] = useState('');
    const [municipio, setMunicipio] = useState('');
    const [parroquia, setParroquia] = useState('');
    const [zonaIndustrial, setZonaIndustrial] = useState('');
    const [avenidaCalle, setAvenidaCalle] = useState('');
    const [casaEdificio, setCasaEdificio] = useState('');
    const [pisoPlanta, setPisoPlanta] = useState('');
    const [tlf, setTlf] = useState('');
    const [tlfHabitacion, setTlfHabitacion] = useState('');
    const [ocupacion, setOcupacion] = useState('');
    const [nacionalidadRepresentante, setNacionalidadRepresentante] = useState('');
    const [cedulaRepresentante, setCedulaRepresentante] = useState('');
    const [nombreRepresentante, setNombreRepresentante] = useState('');
    const [estadoLugarAtencion, setEstadoLugarAtencion] = useState('');
    const [municipioLugarAtencion, setMunicipioLugarAtencion] = useState('');
    const [parroquiaLugarAtencion, setParroquiaLugarAtencion] = useState('');
    const [medico, setMedico] = useState('');
    const [sintomatico, setSintomatico] = useState('');
    const [fechaSintoma, setFechaSintoma] = useState('');
    const [poblacionRiesgo, setPoblacionRiesgo] = useState('');
    const [nroSemanasGestacion, setNroSemanasGestacion] = useState(0);
    const [nroGesta, setNroGesta] = useState(0);
    const [nroPartos, setNroPartos] = useState(0);
    const [nroAbortos, setNroAbortos] = useState(0);
    const [nroCesareas, setNroCesareas] = useState(0);
    const [culminacionEmbarazo, setCulminacionEmbarazo] = useState('');
    const [procedimiento, setProcedimiento] = useState('');
    const [isComplicacion, setIsComplicacion] = useState(false);
    const [complicacion, setComplicacion] = useState('');
    const [nacimiento, setNacimiento] = useState('');
    const [edadGesta, setEdadGesta] = useState(0);
    const [sexoRecienNacido, setSexoRecienNacido] = useState('');
    const [peso, setPeso] = useState(0);
    const [talla, setTalla] = useState(0);
    const [isComplicacionRecienNacido, setIsComplicacionRecienNacido] = useState(false);
    const [complicacionRecienNacido, setComplicacionRecienNacido] = useState('');
    const [relacionPcr, setRelacionPcr] = useState('');
    const [resultado, setResultado] = useState('');
    const [tipoExamen, setTipoExamen] = useState('');
    const [resultadoTipoExamen, setResultadoTipoExamen] = useState('');
    const [fechaTomaMuestra, setFechaTomaMuestra] = useState('');
    const [codigoBarra, setCodigoBarra] = useState('');
    const [observaciones, setObservaciones] = useState('');
    /**
     * ? methods that set values of form
     */
    useEffect(()=>{
        if(estado !== '') {
            gC.setEstado(estado)
        }
        if(municipio !== '') {
            gC.setMunicipio(municipio)
        }

        if(estadoLugarAtencion !== ''){
            gC.setEstadoTwo(estadoLugarAtencion)
        }
        if(municipioLugarAtencion !== ''){
            gC.setMunicipioTwo(municipioLugarAtencion)
        }
    }, [estado, municipio, estadoLugarAtencion, municipioLugarAtencion])

   
    const functionSetNroFicha = (value) => {
        setNroFicha(value)
    }
    const functionSetFechaElaboracion = (value) => {
        setFechaElaboracion(value)
    }
    const functionSetEstSalud = (value) => {
        setEstSalud(value)
    }
    /**
     * * BEGING METHODS BY DATOS PERSONA
     */
    const functionSetNinioCdulado = (value) => {
        setNinioCdulado(value)
    }
    const functionSetNacionalidad = (value) => {
        setNacionalidad(value)
    }
    const functionSetTipoDocumento = (value) => {
        setTipoDocumento(value)
    }
    const functionSetCedula = (value) => {
        setCedula(value)
    }
    const functionSetPasaporte = (value) => {
        setPasaporte(value)
    }
    const functionSetPrimerNombre = (value) => {
        setPrimerNombre(value)
    }
    const functionSetSegundoNombre = (value) => {
        setSegundoNombre(value)
    }
    const functionSetPrimerApellido = (value) => {
        setPrimerApellido(value)
    }
    const functionSetSegundoApellido = (value) => {
        setSegundoApellido(value)
    }
    const functionSetSexo = (value) => {
        setSexo(value)
    }
    const functionSetFechaNacimiento = (value) => {
        setFechaNacimiento(value)
    }
    const functionSetEdad = (value) => {
        setEdad(value)
    }
    const functionSetEstado = (value) => {
        setEstado(value)
    }
    const functionSetMunicipio = (value) => {
        setMunicipio(value);
    }
    const functionSetParroquia = (value) => {
        setParroquia(value)
    }
    const functionSetZonaIndustrial = (value) => {
        setZonaIndustrial(value)
    }
    const functionSetAvenidaCalle = (value) => {
        setAvenidaCalle(value)
    }
    const functionSetCasaEdificio = (value) => {
        setCasaEdificio(value)
    }
    const functionSetPisoPlanta = (value) => {
        setPisoPlanta(value)
    }
    const functionSetTlf = (value) => {
        setTlf(value)
    }
    const functionSetTlfHabitacion = (value) => {
        setTlfHabitacion(value)
    }
    const functionSetOcupacion = (value) => {
        setOcupacion(value)
    }
    const functionSetNacionalidadRepresentante = (value) => {
        setNacionalidadRepresentante(value)
    }
    const functionSetCedulaRepresentante = (value) => {
        setCedulaRepresentante(value)
    }
    const functionSetNombreRepresentante = (value) => {
        setNombreRepresentante(value)
    }
    /**
     * * END METHODS DATOS PERSONA
     */
    /**
     * * BEGIN ANTECEDENTES EPIDEMIOLOGICOS
     */
    const functionSetEstadoLugarAtencion = (value) => {
        setEstadoLugarAtencion(value)
    }
    const functionSetMunicipioLugarAtencion = (value) => {
        setMunicipioLugarAtencion(value)
    }
    const functionSetParroquiaLugarAtencion = (value) => {
        setParroquiaLugarAtencion(value)
    }
    const functionSetMedico = (value) => {
        setMedico(value)
    }
    const functionSetSintomatico = (value) => {
        setSintomatico(value)
    }
    const functionSetFechaSintoma = (value) => {
        setFechaSintoma(value)
    }
    const functionSetPoblacionRiesgo = (value) => {
        setPoblacionRiesgo(value)
    }
    /**
     * * END ANTECEDENTES EPIDEMIOLOGICOS
     */
    /**
     * * BEGIN EMBARAZADAS
     */
    const functionSetNroSemanasGestacion = (value) => {
        setNroSemanasGestacion(value)
    }
    const functionSetNroGesta = (value) => {
        setNroGesta(value)
    }
    const functionSetNroPartos = (value) => {
        setNroPartos(value)
    }
    const functionSetNroAbortos = (value) => {
        setNroAbortos(value)
    }
    const functionSetNroCesareas = (value) => {
        setNroCesareas(value)
    }
    const functionSetCulminacionEmbarazo = (value) => {
        setCulminacionEmbarazo(value)
    }
    const functionSetProcedimiento = (value) => {
        setProcedimiento(value)
    }
    const functionSetIsComplicacion = (value) => {
        setIsComplicacion(value)
    }
    const functionSetComplicacion = (value) => {
        setComplicacion(value)
    }
    const functionSetNacimiento = (value) => {
        setNacimiento(value)
    }
    const functionSetEdadGesta = (value) => {
        setEdadGesta(value)
    }
    const functionSetSexoRecienNacido = (value) => {
        setSexoRecienNacido(value)
    }
    const functionSetPeso = (value) => {
        setPeso(value)
    }
    const functionSetTalla = (value) => {
        setTalla(value)
    }
    const functionSetIsComplicacionRecienNacido = (value) => {
        setIsComplicacionRecienNacido(value)
    }
    const functionSetComplicacionRecienNacido = (value) => {
        setComplicacionRecienNacido(value)
    }
    const functionSetRelacionPcr = (value) => {
        setRelacionPcr(value)
    }
    const functionSetResultado = (value) => {
        setResultado(value)
    }
    /**
     * * END EMBARAZADAS
     */
    const functionSetTipoExamen = (value) => {
        setTipoExamen(value)
    }
    const functionSetResultadoTipoExamen = (value) => {
        setResultadoTipoExamen(value)
    }
    const functionSetFechaTomaMuestra = (value) => {
        setFechaTomaMuestra(value)
    }
    const functionSetCodigoBarra = (value) => {
        setCodigoBarra(value)
    }
    const functionSetObservaciones = (value) => {
        setObservaciones(value)
    }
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
    }, [step]);



    const dataSend = [
        userId, statusSend, nroFicha, fechaElaboracion, estSalud, ninioCdulado,
        nacionalidad, tipoDocumento, cedula, pasaporte, primerNombre, segundoNombre, primerApellido, 
        segundoApellido, sexo, fechaNacimiento, edad, estado, municipio, parroquia, 
        zonaIndustrial, avenidaCalle, casaEdificio, pisoPlanta, tlf,tlfHabitacion,
        ocupacion, nacionalidadRepresentante, cedulaRepresentante, nombreRepresentante, estadoLugarAtencion, municipioLugarAtencion, parroquiaLugarAtencion,
        medico, sintomatico, fechaSintoma, poblacionRiesgo, nroSemanasGestacion, nroGesta,
        nroPartos, nroAbortos, nroCesareas, culminacionEmbarazo, procedimiento, isComplicacion,
        complicacion, nacimiento, edadGesta, sexoRecienNacido, peso, talla, isComplicacionRecienNacido,
        complicacionRecienNacido,relacionPcr, resultado, tipoExamen, fechaTomaMuestra, codigoBarra, observaciones
    ];
    async function loadDataAsync() {
        try {
            await database.getFicha(gC.setDataGlobal, gC.idUser);
        } catch (e) {
            console.warn(e);
        }
    }
    const saveData = () => {
        loadDataAsync();
        database.insertFicha(dataSend, nextStep)
        database.getFicha(gC.setDataGlobal, gC.idUser);
    }
    return (
        <View style={[FormStyle.container, { height: height }]}>
            <PaginatorStepForm CurrentState={step} />
            <View style={[FormStyle.formContent, { height: height }]}>
                <ScrollView style={{ width: "100%", height: height }}>
                    <StepOne
                        currentStep={step}
                        functionSetEstSalud={functionSetEstSalud}
                        fechaElaboracion={fechaElaboracion}
                        functionSetNroFicha={functionSetNroFicha}
                        functionSetFechaElaboracion={functionSetFechaElaboracion}
                        estSalud={estSalud}
                    />
                    <StepTwoA 
                        currentStep={step}
                        ocupacion={ocupacion}
                        functionSetNinioCdulado={functionSetNinioCdulado}
                        functionSetNacionalidad={functionSetNacionalidad}
                        functionSetTipoDocumento={functionSetTipoDocumento}
                        estado={estado}
                        municipio={municipio}
                        parroquia={parroquia}
                        fechaNacimiento={fechaNacimiento}
                        functionSetCedula={functionSetCedula}
                        functionSetPasaporte={functionSetPasaporte}
                        functionSetPrimerNombre={functionSetPrimerNombre}
                        functionSetSegundoNombre={functionSetSegundoNombre}
                        functionSetPrimerApellido={functionSetPrimerApellido}
                        functionSetSegundoApellido={functionSetSegundoApellido}
                        functionSetSexo={functionSetSexo}
                        functionSetFechaNacimiento={functionSetFechaNacimiento}
                        functionSetEdad={functionSetEdad}
                        functionSetEstado={functionSetEstado}
                        functionSetMunicipio={functionSetMunicipio}
                        functionSetParroquia={functionSetParroquia}
                        functionSetZonaIndustrial={functionSetZonaIndustrial}
                        functionSetAvenidaCalle={functionSetAvenidaCalle}
                        functionSetCasaEdificio={functionSetCasaEdificio}
                        functionSetPisoPlanta={functionSetPisoPlanta}
                        functionSetTlf={functionSetTlf}
                        functionSetTlfHabitacion={functionSetTlfHabitacion}
                        functionSetOcupacion={functionSetOcupacion}
                        functionSetNacionalidadRepresentante={functionSetNacionalidadRepresentante}
                        functionSetCedulaRepresentante={functionSetCedulaRepresentante}
                        functionSetNombreRepresentante={functionSetNombreRepresentante}
                    />
                    <StepThreeA 
                        currentStep={step}
                        functionSetEstadoLugarAtencion={functionSetEstadoLugarAtencion}
                        functionSetMunicipioLugarAtencion={functionSetMunicipioLugarAtencion}
                        functionSetParroquiaLugarAtencion={functionSetParroquiaLugarAtencion}
                        functionSetMedico={functionSetMedico}
                        functionSetSintomatico={functionSetSintomatico}
                        functionSetFechaSintoma={functionSetFechaSintoma}
                        functionSetPoblacionRiesgo={functionSetPoblacionRiesgo}
                        municipioLugarAtencion={municipioLugarAtencion}
                        parroquiaLugarAtencion={parroquiaLugarAtencion}
                        fechaSintoma={fechaSintoma}
                    />
                    <StepFourA 
                        currentStep={step}
                        functionSetNroSemanasGestacion={functionSetNroSemanasGestacion}
                        functionSetNroGesta={functionSetNroGesta}
                        functionSetNroPartos={functionSetNroPartos}
                        functionSetNroAbortos={functionSetNroAbortos}
                        functionSetNroCesareas={functionSetNroCesareas}
                        functionSetCulminacionEmbarazo={functionSetCulminacionEmbarazo}
                        functionSetProcedimiento={functionSetProcedimiento}
                        functionSetIsComplicacion={functionSetIsComplicacion}
                        functionSetComplicacion={functionSetComplicacion}
                        functionSetNacimiento={functionSetNacimiento}
                        functionSetEdadGesta={functionSetEdadGesta}
                        functionSetSexoRecienNacido={functionSetSexoRecienNacido}
                        functionSetPeso={functionSetPeso}
                        functionSetTalla={functionSetTalla}
                        functionSetIsComplicacionRecienNacido={functionSetIsComplicacionRecienNacido}
                        functionSetComplicacionRecienNacido={functionSetComplicacionRecienNacido}
                        functionSetRelacionPcr={functionSetRelacionPcr}
                        functionSetResultado={functionSetResultado}
                        culminacionEmbarazo={culminacionEmbarazo}
                        nacimiento={nacimiento}
                    />
                    <StepFive
                        currentStep={step}
                        functionSetTipoExamen={functionSetTipoExamen}
                        functionSetFechaTomaMuestra={functionSetFechaTomaMuestra}
                        functionSetCodigoBarra={functionSetCodigoBarra}
                        functionSetObservaciones={functionSetObservaciones}
                        fechaTomaMuestra={fechaTomaMuestra}
                        functionSetResultadoTipoExamen={functionSetResultadoTipoExamen}
                    />
                    <Success currentStep={step} />
                </ScrollView>
            </View>
            <Buttons
                step={step}
                navigation={navigation}
                FormStyle={FormStyle}
                nextStep={nextStep}
                backStep={backStep}
                widthBtnNext={widthBtnNext}
                saveData={saveData}
                btnBackActive={btnBackActive}
                btnNextActive={btnNextActive}
                contBtnJustify={contBtnJustify} />
        </View>
    );
}

export default Form;