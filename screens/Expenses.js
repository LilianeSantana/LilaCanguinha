import { useState,useEffect } from 'react';
import { View,Text,TextInput,Button,FlatList } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import db from '../database';

export default function Expenses(){
 const [description,setDescription]=useState('');
 const [amount,setAmount]=useState('');
 const [category,setCategory]=useState('Outros');
 const [isFixed,setIsFixed]=useState(false);
 const [list,setList]=useState([]);
 const [selectedMonth,setSelectedMonth]=useState(new Date().toISOString().slice(5,7));

 const load=()=>{
  db.transaction(tx=>{
   tx.executeSql(
    `SELECT * FROM expenses WHERE strftime('%m',date)=? ORDER BY date DESC;`,
    [selectedMonth],
    (_, {rows})=>setList(rows._array)
   );
  });
 };

 const add=()=>{
  const date=new Date().toISOString().split('T')[0];
  db.transaction(tx=>{
   tx.executeSql(
    `INSERT INTO expenses(description,amount,category,date,is_fixed)
     VALUES (?,?,?,?,?)`,
    [description,parseFloat(amount),category,date,isFixed?1:0],
    ()=>load()
   );
  });
  setDescription('');setAmount('');
 };

 useEffect(()=>{load();},[selectedMonth]);

 return(
  <View style={{padding:20}}>
   <Text>Nova despesa</Text>
   <TextInput placeholder="Descrição" value={description} onChangeText={setDescription}/>
   <TextInput placeholder="Valor" value={amount} onChangeText={setAmount} keyboardType="numeric"/>
   <Picker selectedValue={category} onValueChange={setCategory}>
    <Picker.Item label="Moradia" value="Moradia"/>
    <Picker.Item label="Transporte" value="Transporte"/>
    <Picker.Item label="Alimentação" value="Alimentação"/>
    <Picker.Item label="Lazer" value="Lazer"/>
    <Picker.Item label="Contas" value="Contas"/>
    <Picker.Item label="Outros" value="Outros"/>
   </Picker>

   <Button title={isFixed?"Fixa":"Variável"} onPress={()=>setIsFixed(!isFixed)}/>
   <Button title="Adicionar" onPress={add}/>

   <FlatList data={list} renderItem={({item})=>(
    <Text>{item.description} - R${item.amount} - {item.category}</Text>
   )}/>
  </View>
 );
}