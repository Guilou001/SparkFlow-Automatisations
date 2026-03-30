import fitz

pdf_path = "/Users/guilou/Documents/Codes/Claude code/Skills Masters/Projets/.agent/skills/site-replicator/Ressources/PDF offre de service/Service Guillaume Vaudescal.pdf (3).pdf"
try:
    doc = fitz.open(pdf_path)
    page = doc[1] # Page 2 is index 1
    images = page.get_images()
    print(f"Found {len(images)} images on page 2")
    for i, img in enumerate(images):
        xref = img[0]
        base = doc.extract_image(xref)
        out_path = f"/Users/guilou/Documents/Codes/Claude code/Skills Masters/Projets/Guillaume-Vaudescal-Landing/public/profile_{i}.{base['ext']}"
        with open(out_path, "wb") as f:
            f.write(base["image"])
        print(f"Saved: {out_path}")
except Exception as e:
    print(f"Error: {e}")
