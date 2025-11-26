import { useState,useEffect } from 'react';
import { View,Text,TextInput,Button,FlatList } from 'react-native';
import db from '../database';

export default function Savings(){
 const[amount,setAmount]=useState('');
 const[list,setList]=useState([]);

 const load=()=>{
  db.transaction(tx=>{
   tx.executeSql('SELECT * FROM savings ORDER BY date DESC;',[],(_,r)=>setList(r.rows._array));
  });
 };

 const add=()=>{
  const date=new Date().toISOString().split('T')[0];
  db.transaction(tx=>{
   tx.executeSql(`INSERT INTO savings(amount,date) VALUES (?,?)`,
    [parseFloat(amount),date],
    ()=>load()
   );
  });
  setAmount('');
 };

 useEffect(()=>{load();},[]);

 return(
  <View style={{padding:20}}>
   <Text>Nova entrada de poupança</Text>
   <TextInput placeholder="Valor" value={amount} onChangeText={setAmount} keyboardType="numeric"/>
   <Button title="Adicionar" onPress={add}/>
   <FlatList data={list} renderItem={({item})=>(
    <Text>{item.date} - R${item.amount}</Text>
   )}/>
  </View>
 );
}