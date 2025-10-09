import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";

export default function App() {
  return (
    <View style={styles.container}>
      <Link href='/cadastro' style={styles.botao}><Text>cadastro</Text></Link>      
      <Link href='/consulta' style={styles.botao}><Text>consulta</Text></Link>      
    </View>
  );
}
const styles = StyleSheet.create({
  botao:{backgroundColor:'#2554baff', color:'white', padding:15, borderRadius:10},
  container:{flexDirection:'row', justifyContent:'center', gap:20, alignItems:'center', flex:1}
})