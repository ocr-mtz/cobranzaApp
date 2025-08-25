/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, SafeAreaView, StatusBar, Button } from 'react-native';
import Form from './src/components/Form';
import colors from './src/utils/colors';
import ResultCalculation from './src/components/ResultCalculation';
import Footer from './src/components/Footer';

export default function App() {
  /**
   * Uso de useState --> objeto observable al modificar su estado -> es equivalente a un userDefault en swift
   * Es un arreglo [value 1, value 2] --> El primer parametro es donde se guardara el valor de cualquier tipo,
   * el segundo parametro nos sirve para setear los valores al primer parametro, este segundo parametro tambien
   * funciona como una variable de tipo booleana
   */
  const [amount, setAmount] = useState(null);
  const [interest, setInterest] = useState(null);
  const [months, setMonths] = useState(null);
  const [total, setTotal] = useState({});
  const [errorMessage, setErrorMessage] = useState('');
  /**
   * Uso de useEffect --> funcion que nos permite volver a ejecutar codigo al actualizar un estado, se compone de una funcion
   * y un array, dentro de la funcion podemos colocar lo que queremos que se ejecute cuando se actualice algun estado
   * (useState), dentro del array colocaremos el primer parametro que le definimos al useState
   */
  useEffect(() => {
    if (amount && interest && months) {
      calculate();
    } else {
      reset();
    }
  }, [amount, interest, months]);
  /**
   * Funciones declaradas dentro de la funcion principal
   */
  const calculate = () => {
    reset();
    if (!amount) {
      setErrorMessage("Añade la cantidad que quieres solicitar");
    } else if (!interest) {
      setErrorMessage("añade el interes del prestamo");
    } else if (!months) {
      setErrorMessage("Selecciona los meses a pagar");
    } else {
      const i = interest / 100;
      const fee = amount / ((1 - Math.pow(i + 1, -months)) / i);
      setTotal({ 
        monthlyFee: fee.toFixed(2),
        totalPayable: (fee * months).toFixed(2),
      });
    }
  };

  const reset = () => {
    setErrorMessage('');
    setTotal({});
  };

  return (
    <>
      <StatusBar barStyle = "light-content"/>
      <SafeAreaView style = { styles.safeArea }>
        <View style = { styles.background }/>
        <Text style = { styles.titleApp }>Cotizador de Prestamos</Text>
        <Form
          setAmount = { setAmount }
          setInterest = { setInterest }
          setMonths = { setMonths }
        />
      </SafeAreaView>
      <ResultCalculation
        amount = { amount }
        interest = { interest }
        months = { months }
        total = { total }
        errorMessage = { errorMessage }
      />
      <Footer calculate={calculate}/>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    height: 290,
    alignItems: 'center',
  },
  titleApp: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
  },
  background: {
    backgroundColor: colors.PRIMARY_COLOR,
    height: 200,
    width: '100%',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'absolute',
    zIndex: -1,
  },
});
