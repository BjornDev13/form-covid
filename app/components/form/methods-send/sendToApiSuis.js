import axios from 'axios'
import {database} from "../../../db/database"
const sendToApiSuis = (obj, nextStep, functSetStatusSend, setDataGlobal, idUser, dataSendArr, funcSetAvtive) => {
    const formData = new FormData();
    // * Caso
    formData.append("user", obj.username);
    formData.append("password", obj.password)
    formData.append("nroFicha", obj.nroFicha)
    formData.append("fechaElaboracion", obj.fechaElaboracion)
    formData.append("idEstablecimiento", obj.estSalud)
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
    formData.append("cedula", obj.cedula)
    formData.append("pasaporte", obj.pasaporte)
    formData.append("primerNombre", obj.primerNombre)
    formData.append("segundoNombre", obj.segundoNombre)
    formData.append("primerApellido", obj.primerApellido)
    formData.append("segundoApellido", obj.segundoApellido)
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
    formData.append("cedulaRepresentante", obj.cedulaRepresentante)
    formData.append("nombreRepresentante", obj.nombreRepresentante)
    // * Lugar atencion
    formData.append("idParroquiaLugarAtencion", parseInt(obj.parroquiaLugarAtencion))
    // * Condicion sospecha
    formData.append("medico", obj.medico)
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
    formData.append("culminacionEmbarazo", obj.culminacionEmbarazo)
    formData.append("procedimiento", obj.procedimiento)
    formData.append("isComplicacion", obj.isComplicacion ? 1 : 0)
    formData.append("complicacion", obj.complicacion)
    // * Recien nacido
    formData.append("nacimiento", parseInt(obj.nacimiento))
    formData.append("edadGesta", obj.edadGesta)
    formData.append("sexoRecienNacido", obj.sexoRecienNacido)
    formData.append("peso", obj.peso)
    formData.append("talla", obj.talla)
    formData.append("isComplicacionRecienNacido", obj.isComplicacionRecienNacido ? 1 : 0)
    formData.append("complicacionRecienNacido", obj.complicacionRecienNacido ? 1 : 0)
    formData.append("realizoPcrRecienNacido", obj.relacionPcr ? 1 : 0)
    formData.append("resultadoRecienNacido", obj.resultado)
    // * Muestra
    formData.append("idTipoExamen", parseInt(obj.tipoExamen))
    formData.append("resultado", parseInt(obj.resultadoTipoExamen))
    formData.append("fechaTomaMuestra", obj.fechaTomaMuestra)
    formData.append("codigoBarras", obj.codigoBarra)
    formData.append("observaciones", obj.observaciones)
    console.log(formData)
    axios.post('http://sistemas.mpps.gob.ve/index.php/api/registro-simple-covid19',
    //axios.post('http://127.0.0.1:8080/suis/web/index.php/api/registro-simple-covid19',
        formData,
        {
            header: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        }).then(r => {
            console.log('otra cosa:', r.data)
            if (r.data.status) {
                if (r.data.status === 200) {
                    dataSendArr[1] = 'done'
                    database.insertFicha(dataSendArr, nextStep, funcSetAvtive)
                    database.getFicha(setDataGlobal, idUser)
                    funcSetAvtive(false)
                }else if(r.data.status === 400) {
                    funcSetAvtive(false)
                    let  errors = ''
                    const  errorsIndex = Object.keys(r.data.errors)
                    console.log(r.data.errors)
                    for( let errorsTwo of errorsIndex) {
                        if (r.data.errors[errorsTwo].length > 0) {
                            errors += r.data.errors[errorsTwo][0] + "\n"
                            
                        }
                    }
                    alert(errors)
                }
            }else {
                alert(r.data)
                funcSetAvtive(false)
            }
        }).catch(e => {
            console.log('error:',e)
            dataSendArr[1] = 'processing'
            database.insertFicha(dataSendArr, nextStep, funcSetAvtive)
            funcSetAvtive(false)
            database.getFicha(setDataGlobal, idUser)
        })
}
export const sendToApiSuisF = {
    sendToApiSuis
}   