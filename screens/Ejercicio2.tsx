import React from 'react'
import { StyleSheet, View } from 'react-native'

export const Ejercicio2 = () => {
    return (
        <View style={styles.container}>
            <View style={styles.BoxMorado}></View>
            <View style={styles.BoxAmarillo}></View>
            <View style={styles.BoxCeleste}></View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        height: 400,
        width: 400,
        marginTop: 40,
        backgroundColor: 'blue',
        
    },
        BoxMorado: {
        backgroundColor: '#471396',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        top: 0,
        right: 0
    },
        BoxAmarillo: {
        backgroundColor: '#fcf808ff',
        width: 100,
        height: 652,
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        top: 100,
        right: 0,
        
    },
        BoxCeleste: {
        backgroundColor: '#56DFCF',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        bottom: 0,
        right: 0
    }
});
