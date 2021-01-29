import axios from 'axios'
import {database} from "../../../db/database"
const sendToApiSuis = (obj, nextStep, functSetStatusSend, setDataGlobal, idUser, dataSendArr, funcSetAvtive) => {
    const formData = new FormData();
    // * Caso
    formData.append("user", obj.username);
    formData.append("password", obj.password)
    obj.nroFicha !== null && formData.append("nroFicha", obj.nroFicha)
    obj.fechaElaboracion !== null && formData.append("fechaElaboracion", obj.fechaElaboracion)
    obj.estSalud !== null && formData.append("idEstablecimiento", obj.estSalud)
    formData.append("ultimaEscala",obj.ultimaEscala)
    formData.append("nroVuelo", obj.nroVuelo)
    formData.append("idAerolinea", obj.idAerolinea)
    formData.append("idPaisProcedencia", obj.idPaisProcedencia)
    formData.append("fechaArribo", obj.fechaArribo)
    formData.append("idAeropuerto", obj.idAeropuerto)
    formData.append("viaIngreso", obj.viaIngreso)
    // * Persona
    formData.append("menorNoCedulado", obj.ninioCdulado ? 1 : 0)
    formData.append("nroHijo", obj.nroHijo)
    formData.append("idNacionalidad", obj.nacionalidad)
    formData.append("idTipoDocumento", obj.tipoDocumento)
    obj.cedula !== null && formData.append("cedula", obj.cedula)
    obj.pasaporte !== null && formData.append("pasaporte", obj.pasaporte)
    obj.primerNombre !== null && formData.append("primerNombre", obj.primerNombre)
    obj.segundoNombre !== null && formData.append("segundoNombre", obj.segundoNombre)
    obj.primerApellido !== null && formData.append("primerApellido", obj.primerApellido)
    obj.segundoApellido !== null && formData.append("segundoApellido", obj.segundoApellido)
    formData.append("idSexo", obj.sexo)
    formData.append("fechaNacimiento", obj.fechaNacimiento)
    formData.append("edad", obj.edad)
    formData.append("idParroquia", obj.parroquia)
    // * Direccion
    formData.append("urbanizacion", obj.zonaIndustrial)
    formData.append("calle", obj.avenidaCalle)
    formData.append("casa", obj.casaEdificio)
    formData.append("piso", obj.pisoPlanta)
    formData.append("telfMovil", obj.tlf)
    formData.append("telfLocal", obj.tlfHabitacion)
    formData.append("idOcupacion", obj.ocupacion)
    // * Representante
    formData.append("idNacionalidadRepresentante", obj.nacionalidadRepresentante)
    obj.cedulaRepresentante !== null && formData.append("cedulaRepresentante", obj.cedulaRepresentante)
    obj.nombreRepresentante !== null && formData.append("nombreRepresentante", obj.nombreRepresentante)
    // * Lugar atencion
    obj.parroquiaLugarAtencion !== null && formData.append("idParroquiaLugarAtencion", parseInt(obj.parroquiaLugarAtencion))
    // * Condicion sospecha
    obj.medico !== null && formData.append("medico", obj.medico)
    formData.append("sintomatico",obj.sintomatico)
    formData.append("fechaInicioSintoma", obj.fechaSintoma)
    // * Poblacion Riesgo
     obj.poblacionRiesgo.map(id => {
        formData.append("idsPoblacionRiesgo[]", id)
     })
    // for (const id of obj.poblacionRieso) {
    //     formData.append("idsPoblacionRiesgo[]", id)
    //   }
    
    // * Embarazada
    formData.append("nroSemanasGestacion", obj.nroSemanasGestacion)
    formData.append("nroGesta", obj.nroGesta)
    formData.append("nroPartos", obj.nroPartos)
    formData.append("nroAbortos", obj.nroAbortos)
    formData.append("nroCesareas", obj.nroCesareas)
    obj.culminacionEmbarazo !== null && formData.append("culminacionEmbarazo", obj.culminacionEmbarazo)
    obj.procedimiento !== null && formData.append("procedimiento", obj.procedimiento)
    formData.append("isComplicacion", obj.isComplicacion ? 1 : 0)
    obj.complicacion !== null && formData.append("complicacion", obj.complicacion)
    // * Recien nacido
    formData.append("nacimiento", parseInt(obj.nacimiento))
    formData.append("edadGesta", obj.edadGesta)
    formData.append("sexoRecienNacido", obj.sexoRecienNacido)
    formData.append("peso", obj.peso)
    formData.append("talla", obj.talla)
    formData.append("isComplicacionRecienNacido", obj.isComplicacionRecienNacido ? 1 : 0)
    obj.complicacionRecienNacido !== null && formData.append("complicacionRecienNacido", obj.complicacionRecienNacido ? 1 : 0)
    formData.append("realizoPcrRecienNacido", obj.relacionPcr ? 1 : 0)
    obj.resultado !== null && formData.append("resultadoRecienNacido", obj.resultado)
    // * Muestra
    obj.tipoExamen !== null && formData.append("idTipoExamen", parseInt(obj.tipoExamen))
    obj.resultadoTipoExamen !== null && formData.append("resultado", parseInt(obj.resultadoTipoExamen))
    obj.fechaTomaMuestra !== null && formData.append("fechaTomaMuestra", obj.fechaTomaMuestra)
    obj.codigoBarra !== null && formData.append("codigoBarras", obj.codigoBarra)
    obj.observaciones !== null && formData.append("observaciones", obj.observaciones)
    console.log(formData)
    //axios.post('http://sistemas.mpps.gob.ve/index.php/api/registro-simple-covid19',
    axios.post('http://127.0.0.1:8080/suis/web/index.php/api/registro-simple-covid19',
        formData,
        {
            header: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }).then(r => {
            console.log('otra cosa:')
            console.log(r.data)
            if (r.data.status) {
                if (r.data.status === 200) {
                    dataSendArr[1] = 'done'
                    database.insertFicha(dataSendArr, nextStep, funcSetAvtive)
                    database.getFicha(setDataGlobal, idUser)
                    funcSetAvtive(false)
                }else if(r.data.status === 400) {
                    let  errors = ''
                    const  errorsIndex = Object.keys(r.data.errors)
                    console.log(r.data.errors)
                    for( let errorsTwo of errorsIndex) {
                        if (r.data.errors[errorsTwo].length > 0) {
                            errors += r.data.errors[errorsTwo][0] + "\n"
                            
                        }
                    }
                    funcSetAvtive(false)
                    alert(errors)
                }else if(r.data.status === 500) {
                    let  errors = ''
                    const  errorsIndex = Object.keys(r.data.errors)
                    console.log(r.data.errors)
                    for( let errorsTwo of errorsIndex) {
                        if (r.data.errors[errorsTwo].length > 0) {
                            errors += r.data.errors[errorsTwo][0] + "\n"
                            
                        }
                    }
                    funcSetAvtive(false)
                    alert(errors)
                }else {
                    let  errors = ''
                    const  errorsIndex = Object.keys(r.data.errors)
                    console.log(r.data.errors)
                    for( let errorsTwo of errorsIndex) {
                        if (r.data.errors[errorsTwo].length > 0) {
                            errors += r.data.errors[errorsTwo][0] + "\n"
                            
                        }
                    }
                    funcSetAvtive(false)
                    alert(errors)
                }
            }else {
                alert(r.data)
                funcSetAvtive(false)
            }
        }).catch(e => {
            console.warn(e.message);
            if (e.message === "Network Error") {
                alert("Por favor, revise su conexion e intente de nuevo")
                dataSendArr[1] = 'processing'
                database.insertFicha(dataSendArr, nextStep, funcSetAvtive)
                funcSetAvtive(false)
                database.getFicha(setDataGlobal, idUser)
            }else {
                funcSetAvtive(false)
                alert("Estamos teniaendo errores internos, por favor espere")
                dataSendArr[1] = 'processing'
                database.insertFicha(dataSendArr, nextStep, funcSetAvtive)
                funcSetAvtive(false)
                database.getFicha(setDataGlobal, idUser)
            }
            
        })
}
export const sendToApiSuisF = {
    sendToApiSuis
}   