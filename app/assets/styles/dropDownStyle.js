import { StyleSheet } from "react-native";
const DropDownS = StyleSheet.create({
    ContBtnClose:{
        width:"100%",
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    btnCloseModalDrop: {
        backgroundColor:'#E63946',
        borderRadius:50,
        height:30,
        width:30,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom:15,
    },
    btnSearch:{
        backgroundColor:'#E63946',
        borderRadius:50,
        height:30,
        width:30,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
    },
    inputSearchCont: {
        width:"100%",
        display:'flex',
        flexDirection: 'row',
        justifyContent:'space-between',
        alignItems:'center',
        paddingHorizontal:5,
        height:50,
        marginBottom:5,
    },
    inputSearch: {
        borderWidth:1,
        borderColor:'#293241',
        height:50,
        width:280,
        paddingLeft:10,
        borderRadius:50
    },
    ContStb: {
        flex:3,
        width:"100%",
        height:"100%",
        borderBottomWidth:0.5,
        borderBottomColor:"#BBBBBB",
        paddingHorizontal:5,
        paddingVertical:3,
        height:50,
        display:'flex',
        flexDirection: 'column',
        justifyContent:'space-around',
        alignItems:'flex-start',
    },
    EstbText:{
        color: "#BBBBBB",
        fontWeight:'bold',
        fontSize:14,
    }
})

export default DropDownS;