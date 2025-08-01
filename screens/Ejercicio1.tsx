import React from 'react'
import { Text, View } from 'react-native'

export const Ejercicio1 = () => {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, marginBottom: 20 }}>Bienvenido</Text>
            <Text style={{ fontSize: 18 }}>Vector: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14</Text>
            <Text style={{ fontSize: 24, marginBottom: 20, backgroundColor: 'red' }}>Clasificar</Text>  
            <Text style={{ fontSize: 16 }}>Pares: 2, 4, 6, 8, 10, 12, 14</Text>
            <Text style={{ fontSize: 16 }}>Impares: 1, 3, 5, 7, 9, 11, 13</Text>
        </View>
    )
}
