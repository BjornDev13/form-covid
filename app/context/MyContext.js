import React from "react";
export const GlobalContext = React.createContext();
export default class GlobalContextProvider extends React.Component {
  constructor(props) {
    super(props);
    //this.resetAllState = this.resetAllState.bind(this);
    this.setDataGlobal = this.setDataGlobal.bind(this);
    /**
     * ? DECLARE THE STATE
     */
    this.state = {
      dataGlobal:[],
      setDataGlobal: this.setDataGlobal,
    };
  }
  setDataGlobal(data) {
    this.setState({dataGlobal:data})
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
