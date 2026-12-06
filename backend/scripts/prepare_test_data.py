
import csv
import zipfile
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[1]

DATA_DIR = BASE_DIR / "test_data"
IMAGES_DIR = DATA_DIR / "images"

IMAGES_DIR.mkdir(parents=True, exist_ok=True)

counts = {grade: 0 for grade in range(5)}
selected = []

with zipfile.ZipFile(DATA_DIR / "IDRiD.zip") as archive:

    files = archive.namelist()

    # Find the official testing labels
    labels_file = next(
        name for name in files
        if name.lower().endswith("testing labels.csv")
    )

    # Index the testing images
    images = {
        Path(name).stem: name
        for name in files
        if "testing set" in name.lower()
        and name.lower().endswith(".jpg")
    }

    content = archive.read(labels_file).decode("utf-8-sig")

    reader = csv.DictReader(content.splitlines())

    for row in reader:

        grade = int(row["Retinopathy grade"])
        image_id = row["Image name"].strip()

        if counts[grade] >= 3:
            continue

        if image_id not in images:
            continue

        filename = image_id + ".jpg"

        image_data = archive.read(images[image_id])

        (IMAGES_DIR / filename).write_bytes(image_data)

        selected.append([filename, grade])

        counts[grade] += 1

        print(f"{filename} | Grade: {grade}")

        if all(count == 3 for count in counts.values()):
            break

with open(DATA_DIR / "labels.csv", "w", newline="") as file:

    writer = csv.writer(file)

    writer.writerow(["filename", "grade"])

    writer.writerows(selected)

print("\nImages selected:", len(selected))
print("Distribution:", counts)

if not all(count == 3 for count in counts.values()):
    raise RuntimeError("Incomplete test sample")

print("Test dataset successfully prepared!")
