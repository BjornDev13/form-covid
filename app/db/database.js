import * as SQLite from 'expo-sqlite'
const db = SQLite.openDatabase('db.suis');

const setupDatabaseAsync = async () => {
    return new Promise((resolve, reject) => {
        db.transaction(tx => {
            tx.executeSql(
                'CREATE TABLE IF NOT EXISTS covid ( id INTEGER PRIMARY KEY AUTOINCREMENT,  userId INTEGER,  statusSend text, nroFicha text, fechaElaboracion text, estSalud text, ninioCdulado text,  nacionalidad text,  tipoDocumento text,  cedula text, pasaporte text,  primerNombre text,  segundoNombre text,  primerApellido text,  segundoApellido text,  sexo text,  fechaNacimiento text,  edad text,  estado text,  municipio text,  parroquia text,  zonaIndustrial text,  avenidaCalle text,  casaEdificio text,  pisoPlanta text,  tlf text,  tlfHabitacion text,  ocupacion text,  nacionalidadRepresentante text,  cedulaRepresentante text,  nombreRepresentante text,  estadoLugarAtencion text,  municipioLugarAtencion text,  parroquiaLugarAtencion text,  medico text,  sintomatico text,  fechaSintoma text,  poblacionRiesgo text,  nroSemanasGestacion text,  nroGesta text,  nroPartos text,  nroAbortos text,  nroCesareas text,  culminacionEmbarazo text,  procedimiento text,  isComplicacion text,  complicacion text,  nacimiento text,  edadGesta text,  sexoRecienNacido text,  peso text,  talla text,  isComplicacionRecienNacido text,  complicacionRecienNacido text,  relacionPcr text,  resultado text,  tipoExamen text, resultado text,  fechaTomaMuestra date,  codigoBarra text,  observaciones text )'
            )
        },
            (_, error) => { console.warn("db error creating tables"); console.warn(error); reject(error) },
            (_, success) => { resolve(success) }
        )
    })
}

const setupDatabaseUserAsync = async () => {
    return new Promise((resolve, reject) => {
        db.transaction(tx => {
            tx.executeSql(
                'CREATE TABLE IF NOT EXISTS users ( id INTEGER PRIMARY KEY AUTOINCREMENT,  idsuis INTEGER UNIQUE, username text, password text, dataLocal BOOLEAN DEFAULT FALSE)'
            )
        },
            (_, error) => { console.warn("db error creating tables"); console.warn(error); reject(error) },
            (_, success) => { console.log('tabla de usuarios creada') }
        )
    })
}

const createTableEstavblecimiento = async () => {
    return new Promise((resolve, reject) => {
        db.transaction(tx => {
            tx.executeSql(
                'CREATE TABLE IF NOT EXISTS establecimiento ( id INTEGER PRIMARY KEY AUTOINCREMENT,  idestb text, descripcion text, parroquia INTEGER)'
            )
        },
            (_, error) => { console.warn("db error creating table tipo examen"); console.warn(error); reject(error) },
            (_, success) => { console.info('tabla ESTABLECIMIENTO creada exitosamente') }
        )
    })
}



const getFicha = (setDataFunc, userId) => {
    db.transaction(
        tx => {
            tx.executeSql(
                'select * from covid where userId = ?',
                [userId],
                (_, { rows: { _array } }) => {
                    setDataFunc(_array)
                }
            );
        },
        (t, error) => { console.warn("db error get ficaha" + t); console.warn(error) },
        (_t, _success) => { console.info("data de la ficha cargada") }
    );
}
const getUser = (usuario, clave, setDataUser) => {
    db.transaction(
        tx => {
            tx.executeSql(
                'select idsuis, dataLocal from users where username=? AND password=?',
                [usuario, clave],
                (_, { rows: { _array } }) => {
                    if (_array.length > 0) {
                        setDataUser(_array[0]);
                    } else {
                        setDataUser({});
                    }
                }
            );
        },
        (t, error) => { 
            //console.warn(t);
            setupDatabaseUserAsync()
        },
        (_t, _success) => { console.info("data del usuario cargada") }
    );
}

const updateUserDataLocal = (usuario, valorNew) => {
    db.transaction(
        tx => {
            tx.executeSql(
                'update users set dataLocal=? where idsuis = ?',
                [valorNew, usuario],
                (tx, results) => {
                    console.log('Results', results.rowsAffected);
                }
            );
        },
        (t, error) => { 
            //console.warn(t);
            console.log(t)
        },
        (_t, _success) => { console.info("valor actualizado correctamente") }
    );
}


//TODO CAMBIAR EL VALOR DEL USER ID
const insertFicha = (dataFicha, nextStep) => {
    db.transaction(tx => {
        tx.executeSql('insert into covid ( userId, statusSend, nroFicha, fechaElaboracion, estSalud, ninioCdulado, nacionalidad, tipoDocumento, cedula, pasaporte, primerNombre, segundoNombre, primerApellido, segundoApellido, sexo, fechaNacimiento, edad, estado, municipio, parroquia, zonaIndustrial, avenidaCalle, casaEdificio, pisoPlanta, tlf, tlfHabitacion, ocupacion, nacionalidadRepresentante, cedulaRepresentante, nombreRepresentante, estadoLugarAtencion, municipioLugarAtencion, parroquiaLugarAtencion, medico, sintomatico, fechaSintoma, poblacionRiesgo, nroSemanasGestacion, nroGesta, nroPartos, nroAbortos, nroCesareas, culminacionEmbarazo, procedimiento, isComplicacion, complicacion, nacimiento, edadGesta, sexoRecienNacido, peso, talla, isComplicacionRecienNacido, complicacionRecienNacido, relacionPcr, resultado, tipoExamen, fechaTomaMuestra, codigoBarra, observaciones ) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', dataFicha);
    },
        (t, error) => { console.log("db error ficha " + t); console.log(error); },
        (t, success) => { nextStep() }
    )
}
// *obtenemos el valor del usuario
const insertUser = (idSuis, username, pass, setDataUser) => {
    db.transaction(tx => {
        tx.executeSql('insert into users (idsuis, username, password) values (?,?,?)', [idSuis, username, pass])
    },
    (t, error) => { console.log("db error insertUser " + t); console.log(error); },
    (t, success) => {
        getUser(username, pass, setDataUser);
    })
}

const dropDatabaseTablesAsync = async () => {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'drop table covid',
          [],
          (_, result) => { console.log('tabla covid eliminada correctamente') },
          (_, error) => { console.log("error dropping users table"); reject(error)
          }
        )
      })
    })
  }
  const dropDatabaseTablesUserAsync = async () => {
    return new Promise((resolve, reject) => {
      db.transaction(tx => {
        tx.executeSql(
          'drop table users',
          [],
          (_, result) => { console.log('ok') },
          (_, error) => { console.log("error dropping users table"); reject(error)
          }
        )
      })
    })
  }

export const database = {
    setupDatabaseAsync,
    getFicha,
    insertFicha,
    dropDatabaseTablesAsync, 
    setupDatabaseUserAsync, 
    getUser, 
    insertUser,
    dropDatabaseTablesUserAsync,
    updateUserDataLocal
}