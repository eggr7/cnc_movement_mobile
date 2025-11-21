import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';

export default function RootLayout() {
  const [estado, setEstado] = useState('Desconectado');
  const API_URL = 'https://unweighing-delana-nonvitrified.ngrok-free.dev/api';

  const conectarCNC = async () => {
    try {
      const response = await fetch(`${API_URL}/conectar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        setEstado('Conectado');
        Alert.alert('Éxito', 'CNC conectada correctamente');
      } else {
        Alert.alert('Error', data.message);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo conectar al servidor');
      console.error(error);
    }
  };

  const moverCNC = async (eje: string, distancia: number) => {
    try {
      const response = await fetch(`${API_URL}/mover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eje, distancia })
      });
      const data = await response.json();
      if (data.success) {
        Alert.alert('Movimiento exitoso', `Comando: ${data.comando}`);
      } else {
        Alert.alert('Error', data.message);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo enviar el comando');
      console.error(error);
    }
  };

  const spindleOn = async () => {
    try {
      const response = await fetch(`${API_URL}/spindle_on`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        Alert.alert('Spindle', 'Spindle encendido');
      } else {
        Alert.alert('Spindle', data.message);
      }
    } catch (error) {
      Alert.alert('Spindle', 'Error al encender');
      console.error(error);
    }
  };

  const spindleOff = async () => {
    try {
      const response = await fetch(`${API_URL}/spindle_off`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.success) {
        Alert.alert('Spindle', 'Spindle apagado');
      } else {
        Alert.alert('Spindle', data.message);
      }
    } catch (error) {
      Alert.alert('Spindle', 'Error al apagar');
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Control CNC</Text>
      <Text style={styles.estado}>Estado: {estado}</Text>

      <TouchableOpacity style={styles.btnConectar} onPress={conectarCNC}>
        <Text style={styles.textoBtn}>Conectar CNC</Text>
      </TouchableOpacity>

      {/* Spindle Control */}
      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Spindle</Text>
        <View style={styles.fila}>
          <TouchableOpacity style={styles.btn} onPress={spindleOn}>
            <Text style={styles.textoBtn}>Encender Spindle</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={spindleOff}>
            <Text style={styles.textoBtn}>Apagar Spindle</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Eje X</Text>
        <View style={styles.fila}>
          <TouchableOpacity style={styles.btn} onPress={() => moverCNC('X', -1)}>
            <Text style={styles.textoBtn}>← Izquierda</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={() => moverCNC('X', 1)}>
            <Text style={styles.textoBtn}>Derecha →</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Eje Y</Text>
        <View style={styles.fila}>
          <TouchableOpacity style={styles.btn} onPress={() => moverCNC('Y', 1)}>
            <Text style={styles.textoBtn}>↑ Arriba</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={() => moverCNC('Y', -1)}>
            <Text style={styles.textoBtn}>Abajo ↓</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Eje Z</Text>
        <View style={styles.fila}>
          <TouchableOpacity style={styles.btn} onPress={() => moverCNC('Z', 1)}>
            <Text style={styles.textoBtn}>↑ Subir</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={() => moverCNC('Z', -1)}>
            <Text style={styles.textoBtn}>Bajar ↓</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  estado: {
    fontSize: 18,
    color: '#4caf50',
    marginBottom: 30,
  },
  btnConectar: {
    backgroundColor: '#2196f3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 30,
  },
  seccion: {
    marginVertical: 15,
    alignItems: 'center',
  },
  subtitulo: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 10,
  },
  fila: {
    flexDirection: 'row',
    gap: 15,
  },
  btn: {
    backgroundColor: '#4caf50',
    padding: 15,
    borderRadius: 10,
    minWidth: 140,
  },
  textoBtn: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
