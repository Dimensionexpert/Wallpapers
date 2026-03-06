import os
import subprocess
from flask_cors import CORS
from flask import Flask, jsonify, send_from_directory, request
app = Flask(__name__)
CORS(app)
WALLPAPER_DIR = '/home/cypher/Downloads/Wallpaper'


@app.route('/wallpapers')
def wall():
    return jsonify(os.listdir(WALLPAPER_DIR)) 

@app.route('/wallpapers/<name>')
def serve_img(name):
    return send_from_directory(WALLPAPER_DIR, name)

@app.route('/apply', methods =['POST'])
def apply():
    name = request.json['name']
    subprocess.run(['swww', 'img', WALLPAPER_DIR+'/'+ name, '--transition-type', 'fade', '--transition-duration', '1', '--transition-fps', '90'])
    return jsonify({'status': 'ok'})
app.run(port=5000)