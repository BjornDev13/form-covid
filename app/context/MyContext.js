import React from "react";
export const GlobalContext = React.createContext();
export default class GlobalContextProvider extends React.Component {
  constructor(props) {
    super(props);
    //this.resetAllState = this.resetAllState.bind(this);
    /**
     * ? DECLARE THE STATE
     */
    this.state = {
    };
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
