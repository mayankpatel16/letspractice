import os
import json
import requests

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

TOKEN = os.getenv("SHUTTERSTOCK_TOKEN")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_FILE = "data/licensed_images.json"


def load_images():

    if not os.path.exists(DATA_FILE):
        return []

    with open(
        DATA_FILE,
        "r",
        encoding="utf-8"
    ) as f:

        return json.load(f)


@app.get("/api/images/search")
def search_images(q: str = ""):

    images = load_images()

    if not q:
        return images

    q = q.lower()

    results = []

    for image in images:

        description = image.get(
            "description",
            ""
        ).lower()

        keywords = [
            k.lower()
            for k in image.get(
                "keywords",
                []
            )
        ]

        if (
            q in description
            or any(q in kw for kw in keywords)
        ):
            results.append(image)

    return results


@app.get("/api/images/all")
def get_all_images():

    return load_images()


@app.get("/api/images/download/{license_id}")
def download_image(
    license_id: str
):

    response = requests.post(
        f"https://api.shutterstock.com/v2/images/licenses/{license_id}/downloads",
        headers={
            "Authorization":
            f"Bearer {TOKEN}",
            "Accept":
            "application/json"
        }
    )

    response.raise_for_status()

    return response.json()