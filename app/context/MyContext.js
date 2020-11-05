import React from "react";
export const GlobalContext = React.createContext();
export default class GlobalContextProvider extends React.Component {
  constructor(props) {
    super(props);
    //this.resetAllState = this.resetAllState.bind(this);
    this.setDataGlobal = this.setDataGlobal.bind(this);
    this.setIdUser = this.setIdUser.bind(this);
    this.setEstado = this.setEstado.bind(this);
    this.setMunicipio = this.setMunicipio.bind(this);
    this.setEstadoTwo = this.setEstadoTwo.bind(this);
    this.setMunicipioTwo = this.setMunicipioTwo.bind(this);
    /**
     * ? DECLARE THE STATE
     */
    this.state = {
      dataGlobal:[],
      estado: '',
      municipio:'',
      setEstado: this.setEstado,
      setMunicipio: this.setMunicipio,
      estadoTwo: '',
      municipioTwo:'',
      setEstadoTwo: this.setEstadoTwo,
      setMunicipioTwo: this.setMunicipioTwo,
      setDataGlobal: this.setDataGlobal,
      idUser: null,
      setIdUser: this.setIdUser,
    };
  }
  setDataGlobal(data) {
    this.setState({dataGlobal:data})
  }
  setIdUser(val) {
    this.setState({idUser:val})
  }
  setEstado(val) {
    this.setState({estado:val})
  }
  setMunicipio(val) {
    this.setState({municipio: val})
  }

  setEstadoTwo(val) {
    this.setState({estadoTwo:val})
  }
  setMunicipioTwo(val) {
    this.setState({municipioTwo: val})
  }
  /**
  * ! Renderiza el componente
  */
  render() {
    return (
      <GlobalContext.Provider value={this.state}>
        {this.props.children}
      </GlobalContext.Provider>
    );
  }
}
