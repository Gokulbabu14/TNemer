import os
import json
import zipfile
from PIL import Image

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def compress_image(image_path):
    img = Image.open(image_path)
    img.save(image_path, optimize=True, quality=40)

def create_zip(report_id, json_data, image_path):
    zip_path = f"{UPLOAD_FOLDER}/report_{report_id}.zip"

    json_path = f"{UPLOAD_FOLDER}/report_{report_id}.json"
    with open(json_path, "w") as f:
        json.dump(json_data, f)

    with zipfile.ZipFile(zip_path, "w") as zipf:
        zipf.write(json_path, arcname="report.json")
        zipf.write(image_path, arcname="image.jpg")

    os.remove(json_path)

    return zip_path
