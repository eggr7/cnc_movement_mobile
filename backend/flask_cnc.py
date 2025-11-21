from flask import Flask, request, jsonify
from flask_cors import CORS
import serial
import time

app = Flask(__name__)
CORS(app)  # Permitir peticiones desde la app móvil

# Configurar conexión con CNC
cnc = None

def conectar_cnc():
    global cnc
    try:
        cnc = serial.Serial('COM8', 115200, timeout=1)
        cnc.write(b"\r\n\r\n")
        time.sleep(2)
        cnc.flushInput()
        cnc.write(b'$X\n')  # Desbloquear GRBL
        time.sleep(0.5)
        cnc.write(b'G91\n')  # Modo incremental
        cnc.write(b'G21\n')  # Milímetros
        return True
    except Exception as e:
        print(f"Error conectando: {e}")
        return False

@app.route('/')
def home():
    return jsonify({"status": "Backend CNC funcionando"})

@app.route('/api/conectar', methods=['POST'])
def conectar():
    if conectar_cnc():
        return jsonify({"success": True, "message": "CNC conectada"})
    return jsonify({"success": False, "message": "Error al conectar"}), 500

@app.route('/api/mover', methods=['POST'])
def mover():
    data = request.json
    eje = data.get('eje')  # 'X', 'Y' o 'Z'
    distancia = data.get('distancia', 1)  # Por defecto dejaremos1mm para nomover tanto la minicnc
    
    if cnc is None:
        return jsonify({"success": False, "message": "CNC no conectada"}), 400
    
    try:
        comando = f'G0 {eje}{distancia}\n'
        cnc.write(comando.encode())
        time.sleep(0.1)
        respuesta = cnc.readline().decode().strip()
        
        return jsonify({
            "success": True,
            "comando": comando.strip(),
            "respuesta": respuesta
        })
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500
    
    
    
    
@app.route('/api/spindle_on', methods=['POST'])
def spindle_on():
    if cnc is None:
        return jsonify({"success": False, "message": "CNC no conectada"}), 400
    try:
        # Cambia el valor de S (velocidad) según el motor real
        cnc.write(b'S1000\n')      # Opcional: establece velocidad
        time.sleep(0.05)
        cnc.write(b'M3\n')         # Enciende el spindle (sentido horario)
        time.sleep(0.1)
        respuesta = cnc.readline().decode().strip()
        return jsonify({"success": True, "respuesta": respuesta})
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route('/api/spindle_off', methods=['POST'])
def spindle_off():
    if cnc is None:
        return jsonify({"success": False, "message": "CNC no conectada"}), 400
    try:
        cnc.write(b'M5\n')         # Apaga el spindle
        time.sleep(0.1)
        respuesta = cnc.readline().decode().strip()
        return jsonify({"success": True, "respuesta": respuesta})
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
