import React from 'react'
import { StyleSheet, View } from 'react-native'

export const Ejercicio3 = () => {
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
        top: 250,
        right: 300
    },
        BoxAmarillo: {
        backgroundColor: '#fcf808ff',
        width: 100,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        top: 350,
        right: 300,
        
    },
        BoxCeleste: {
        backgroundColor: '#56DFCF',
        width: 400,
        height: 100,
        borderWidth: 10,
        borderColor: 'white',
        position: 'absolute',
        bottom: 302,
        right: 0
    }
});
