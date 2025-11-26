import * as FileSystem from 'expo-file-system';
import Papa from 'papaparse';
import db from '../database';
import { Button, View, Text } from 'react-native';

export default function ExportData(){

 const exportCsv=()=>{
  db.transaction(tx=>{
   tx.executeSql('SELECT * FROM expenses;',[],(_, {rows})=>{
    const csv=Papa.unparse(rows._array);
    const path=FileSystem.documentDirectory+'lilacanguinha_dados.csv';
    FileSystem.writeAsStringAsync(path,csv).then(()=>{
     alert(`Arquivo exportado para: ${path}`);
    });
   });
  });
 };

 return(
  <View style={{padding:20}}>
   <Text>Exportar dados do app</Text>
   <Button title="Exportar CSV" onPress={exportCsv}/>
  </View>
 );
}