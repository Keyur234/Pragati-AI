import requests

url = "http://127.0.0.1:8000/api/ingest/upload"
files = {
    "file": ("Field_Operations_Manual_2026.txt", b"Ministry of Statistics and Programme Implementation\nNSS 78th Round Manual\nClause 3.1: Sampling units validation and substitution.", "text/plain")
}
data = {
    "auto_ocr": "true"
}

response = requests.post(url, files=files, data=data)
print("Upload Status:", response.status_code)
print("Upload Result:", response.json())
