# Tiap halaman dijadikan gambar 1920x1080 agar sama persis di semua penampil PDF HP; tautan disalin.
import sys, fitz

LIVE = "http://localhost:3066"  # alamat lokal di PDF diganti ke situs live

asal, hasil = fitz.open(sys.argv[1]), fitz.open()
for hal in asal:
    baru = hasil.new_page(width=hal.rect.width, height=hal.rect.height)
    pix = hal.get_pixmap(matrix=fitz.Matrix(1920 / hal.rect.width, 1920 / hal.rect.width), alpha=False)
    baru.insert_image(baru.rect, stream=pix.tobytes("jpg", jpg_quality=86))
    for link in hal.get_links():
        if link["kind"] == fitz.LINK_URI:
            uri = link["uri"].replace("http://localhost:3066", LIVE)
            baru.insert_link({"kind": fitz.LINK_URI, "from": link["from"], "uri": uri})
hasil.save(sys.argv[2], garbage=4, deflate=True)
print(sys.argv[2], len(hasil), "halaman", round(len(open(sys.argv[2], "rb").read()) / 1e6, 2), "MB")
