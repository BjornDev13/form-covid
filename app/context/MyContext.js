import React from "react";
export const GlobalContext = React.createContext();
export default class GlobalContextProvider extends React.Component {
  constructor(props) {
    super(props);
    //this.resetAllState = this.resetAllState.bind(this);
    this.setDataGlobal = this.setDataGlobal.bind(this);
    this.setIdUser = this.setIdUser.bind(this);
    this.setMunicipio = this.setMunicipio.bind(this);
    this.setEstado = this.setEstado.bind(this);
    /**
     * ? DECLARE THE STATE
     */
    this.state = {
      dataGlobal:[],
      municipio:'',
      estado: '',
      setEstado: this.setEstado,
      setMunicipio: this.setMunicipio,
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
  setMunicipio(val) {
    this.setState({municipio: val})
  }
  setEstado(val) {
    this.setState({estado:val})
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
