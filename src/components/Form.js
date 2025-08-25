import React, { useState, useEffect } from 'react';
import { StyleSheet, TextInput, View, Text } from 'react-native';
import color from '../utils/colors';
import SelectDropdown from "react-native-select-dropdown";

export default function Form(props) {
    const {setAmount, setInterest, setMonths} = props;
    const [monthsOptions, setMonthsOptions] = useState([]);

    useEffect(() => {
        setTimeout(() => {
            setMonthsOptions([
                {title: 'Selecciona los plazos...', value: null},
                {title: '3 Meses', value: 3},
                {title: '6 Meses', value: 6},
                {title: '12 Meses', value: 12},
                {title: '24 Meses', value: 24},
            ]);
        }, 1000);
    }, []);

    return (
        <View style = { styles.viewForm }>
            <View style = { styles.viewInputs }>
                <TextInput 
                    placeholder = "Cantidad a pedir" 
                    keyboardType = "numeric" 
                    style = { styles.input }
                    onChange = {(e) => setAmount(e.nativeEvent.text) }
                />
                <TextInput 
                    placeholder = "Interes %" 
                    keyboardType = "numeric"
                    style = { [styles.input, styles.inputPorcentage] }
                    onChange = {(e) => setInterest(e.nativeEvent.text) }
                />
            </View>

            <View style = {{ height: 50 }}>
                <SelectDropdown
                    data = { monthsOptions }
                    onSelect = {(selectedItem, index) => {
                        setMonths(selectedItem.value)
                    }}
                    renderButton = {(selectedItem, isOpen) => {
                        return (
                            <View style = { stylesPicker.dropdownButton }>
                                <Text style = { stylesPicker.dropdownButtonTxt }>{ selectedItem?.title || 'Selecciona los plazos...' }</Text>
                            </View>
                        );
                    }}
                    renderItem = {(item, index, isSelected) => {
                        return (
                            <View style = {{
                                ...stylesPicker.dropdownItem,
                                ...(isSelected && {backgroundColor: '#D2D9DF'}),
                            }}>
                                <Text style = { stylesPicker.dropdownItemTxt }>{ item.title }</Text>
                            </View>
                        );
                    }}
                    dropdownStyle = { stylesPicker.dropdownMenu }
                />
            </View>
                        
        </View>
    );
}

const styles = StyleSheet.create({
    viewForm: {
        position: 'absolute',
        bottom: 0,
        width: '85%',
        paddingHorizontal: 50,
        backgroundColor: color.PRIMARY_COLOR_DARK,
        borderRadius: 30,
        height: 180,
        justifyContent: 'center',
    },
    viewInputs: {
        flexDirection: 'row',
    },
    input: {
        height: 50,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: color.PRIMARY_COLOR,
        borderRadius: 5,
        width: '60%',
        marginLeft: -5,
        marginRight: 5,
        marginBottom: 10,
        color: '#000',
        paddingHorizontal: 15,
    },
    inputPorcentage: {
        width: '40%',
        marginLeft: 5,
    },
});

const stylesPicker = StyleSheet.create({
    dropdownMenu: {
        backgroundColor: '#E9ECEF',
        borderRadius: 8,
        height: 100,
    },
    dropdownButton: {
        width: '100%',
        flex: 1,
        height: 50,
        backgroundColor: '#E9ECEF',
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    dropdownButtonTxt: {
        flex: 1,
        fontSize: 18,
        fontWeight: '500',
        color: '#000',
        textAlign: 'center',
    },
    dropdownItem: {
        width: '100%',
        height: 50,
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#B1BDC8',
    },
    dropdownItemTxt: {
        flex: 1,
        fontSize: 18,
        fontWeight: '500',
        color: '#121E26',
        textAlign: 'center',
    },
});


// NOTA: para colocar comentarios dentro de los returns
{/*
    <Picker
    selectedValue={selectedValue}
    onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}
    itemStyle={{ height:'100%', width: '100%', backgroundColor: '#fff' }}
    >
        <Picker.Item label='Select item...' value={null}/>
        <Picker.Item label='Java' value={1}/>
        <Picker.Item label='TypeScript' value={2}/>
        <Picker.Item label='Python' value={3}/>
    </Picker>

    <RNPickerSelect
                onValueChange={(value) => console.log(value)}
                items={[
                    { label: 'Football', value: 'football' },
                    { label: 'Baseball', value: 'baseball' },
                    { label: 'Hockey', value: 'hockey' },
                ]}
                />
*/}