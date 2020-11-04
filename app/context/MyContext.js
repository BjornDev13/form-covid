import React from "react";
export const GlobalContext = React.createContext();
export default class GlobalContextProvider extends React.Component {
  constructor(props) {
    super(props);
    //this.resetAllState = this.resetAllState.bind(this);
    this.setDataGlobal = this.setDataGlobal.bind(this);
    this.setIdUser = this.setIdUser.bind(this);
    /**
     * ? DECLARE THE STATE
     */
    this.state = {
      dataGlobal:[],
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
