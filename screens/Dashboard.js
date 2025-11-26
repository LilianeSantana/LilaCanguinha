import { useState,useEffect } from 'react';
import { View,Text } from 'react-native';
import db from '../database';

export default function Dashboard(){
 const[gastos,setGastos]=useState(0);
 const[poupado,setPoupado]=useState(0);

 const load=()=>{
  db.transaction(tx=>{
   tx.executeSql('SELECT SUM(amount) AS total FROM expenses;',[],(_,r)=>setGastos(r.rows._array[0].total||0));
   tx.executeSql('SELECT SUM(amount) AS total FROM savings;',[],(_,r)=>setPoupado(r.rows._array[0].total||0));
  });
 };

 useEffect(()=>{load();},[]);

 return(
  <View style={{padding:20}}>
   <Text>Total gasto: R${gastos}</Text>
   <Text>Total guardado: R${poupado}</Text>
   <Text>Saldo: R${poupado-gastos}</Text>
  </View>
 );
}