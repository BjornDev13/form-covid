import { Platform, StyleSheet } from "react-native";
const Form = StyleSheet.create({
container:{
    flex:1,
    marginTop: Platform.OS === "android" ? 40 : 0,
    display:'flex',
    flexDirection:'column',
    justifyContent:'space-between',
    alignItems:'center',
    padding:10
},
/**
 * ? styles by paginator of steps
 */
PaginatorSteps: {
    width:'100%',
    height:50,
    borderRadius:15,
    backgroundColor:'#293241',
    display: "flex",
    flexDirection: "row",
    justifyContent: 'space-evenly',
    alignItems: "center"
},
PaginatorStepsNumber:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:50,
    width:25,
    height:25,
    borderWidth:1,
    backgroundColor:"#293241", 
    borderColor:"#98C1D9",
},
PaginatorStepsText:{
    fontSize:14,
    fontWeight:"bold",
    color:"#98C1D9",
},
/**
 * ? class actives
 */
PaginatorStepsTextActive: {
    fontSize:14,
    fontWeight:"bold",
    color:"#FFFFFF",
},
PaginatorStepsNumberActive:{
    display:'flex',
    flexDirection:'row',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:50,
    width:25,
    height:25,
    borderWidth:1,
    backgroundColor:"#E63946", 
    borderColor:"#FFFFFF"
},
/**
 * ! end
 */
/**
 * ? styles by form 
 */
formContent: {
    flex:3,
    overflow:'scroll',
    width:'100%',
    display:'flex',
    flexDirection:'column',
    justifyContent:'flex-start',
    alignItems:'center',
},
/**
 * ? styles btn next and back
 */
contButtons: {
    width:"100%",
    display:'flex',
    flexDirection:'row',
    alignItems:'center',
},
btnNext:{
    backgroundColor:'#E63946',
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height:50,
    borderRadius:15,
},
btnNextText:{
    color:'#FFFFFF',
    fontWeight:'bold',
    fontSize:14,
},
btnBack:{
    backgroundColor:'#293241',
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    height:50,
    borderRadius:15,
},
btnBackText:{
    color:'#FFFFFF',
    fontWeight:'bold',
    fontSize:14,
},
/**
 * ! end styles btn next and back
 */
/**
 * ! end
 */
/**
 * ? styles by Form 
 */
Form:{
    flex:1,
    marginTop:10,
    flexDirection:"column",
    justifyContent: "center",
    alignItems:"center",
    width:'100%',
    zIndex:99
},
FormHead:{
    display:"flex",
    flexDirection:"row",
    justifyContent:"center",
    alignItems:"center",
},
FormHeadText:{
    fontSize:14,
    fontWeight:"bold",
    color:"#E63946"
},
/**
 * ? style Input
 */
InputContOne:{
    display:"flex",
    flexDirection:"column",
    justifyContent:"space-evenly",
    alignItems:"flex-start",
    width:"100%"
},
InputLabel: {
    color:"#BBBBBB",
    fontWeight:"bold"
},
Input:{
    width:"100%",
    height:40,
    color:"#E63946",
    paddingHorizontal:10,
    borderBottomColor:"#A9A9A9",
    borderBottomWidth:0.5
},
/**
 * ! end 
 */
})

export default Form;