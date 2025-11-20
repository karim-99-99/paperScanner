import qrcode

NOTEBOOK_ID = "NOTEBOOK-001"
PAGES = 5  # Number of pages in the notebook
SECRET_KEY = "PAPER-SCANNER-SECURE-2025"  # Optional secret for validation

for i in range(1, PAGES + 1):
    qr_data = f"{NOTEBOOK_ID}-PAGE-{i:03}|{SECRET_KEY}"
    img = qrcode.make(qr_data)
    filename = f"qr_page_{i:03}.png"
    img.save(filename)
    print(f"✅ Saved QR for page {i}: {filename}")
