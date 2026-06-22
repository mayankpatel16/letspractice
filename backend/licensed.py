import os
import json
import truststore
truststore.inject_into_ssl()
import requests

from dotenv import load_dotenv
load_dotenv()

TOKEN = os.getenv("SHUTTERSTOCK_TOKEN")

HEADERS = {
    "Authorization": f"Bearer {TOKEN}",
    "Accept": "application/json"
}

OUTPUT_FILE = "data/licensed_images.json"


def get_licenses():

    licenses = []
    page = 1

    while True:
        response = requests.get(
            "https://api.shutterstock.com/v2/images/licenses",
            headers=HEADERS,
            params={
                "page": page,
                "per_page": 50
            }
        )
        
        data = response.json().get("data", [])
        response.raise_for_status()
        
        if not data:
            break

        licenses.extend(data)
        page += 1
    return licenses

def get_image_details(image_id):

    response = requests.get(
        f"https://api.shutterstock.com/v2/images/{image_id}",
        headers=HEADERS,
        params={
            "view": "full"
        }
    )
    response.raise_for_status()
    return response.json()


def sync():

    licenses = get_licenses()
    print(f"Found {len(licenses)} licensed images")
    images = []

    for index, item in enumerate(licenses):

        image_id = item["image"]["id"]

        try:

            print(f"image id {image_id}")
            details = get_image_details(image_id)
            preview_url = ""
            assets = details.get("assets", {})

            if assets.get("preview"):
                preview_url = assets["preview"]["url"]

            elif assets.get("large_thumb"):
                preview_url = assets["large_thumb"]["url"]

            images.append({
                "imageId": image_id,
                "licenseId": item["license_id"],
                "description": details.get("description", ""),
                "keywords": details.get("keywords", []),
                "contributor": details.get("contributor", {}),
                "aspect": details.get("aspect"),
                "image_type": details.get("image_type"),
                "thumbnail_url": preview_url
            })

            print(
                f"{index+1}/{len(licenses)} Synced {image_id}"
            )

        except Exception as e:

            print(
                f"Failed {image_id}: {e}"
            )

    os.makedirs("data", exist_ok=True)

    with open(
        OUTPUT_FILE,
        "w",
        encoding="utf-8"
    ) as f:

        json.dump(
            images,
            f,
            indent=2
        )

    print(
        f"Saved {len(images)} images"
    )


if __name__ == "__main__":
    sync()