"""把原圖裁走白邊、統一大小並壓成 WebP。人物會去掉白色背景，才可以放在彩色的職員證上。

用法：python3 tools/prepare-images.py <原圖資料夾> <主題資料夾>
原圖資料夾內要有 people/ items/ workplaces/ duties/（缺少的會略過）。
需要：pip install pillow numpy scipy
"""
import sys
from multiprocessing import Pool
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

# 種類: (畫布寬, 畫布高, 留邊比例)；畫布為 None 時保留裁切後的比例，只限制最長邊
SPECS = {
    "items": (640, 640, 0.05),
    "people": (None, 1200, 0.0),
    "workplaces": (1120, 840, 0.02),
    "duties": (1120, 840, 0.02),
}


def cut_out(image):
    """去掉和邊緣相連的白色，以及兩腳之間的白色。白色衣服有線條圍住，所以不受影響。"""
    pixels = np.pad(np.asarray(image).astype(float), ((6, 6), (6, 6), (0, 0)), constant_values=255)
    darkest = pixels.min(axis=2)
    areas, _ = ndimage.label(darkest >= 247)
    background = areas == areas[0, 0]

    holes, count = ndimage.label((darkest >= 252) & ~background)
    ids = np.arange(1, count + 1)
    sizes = ndimage.sum(holes > 0, holes, ids)
    centres = ndimage.center_of_mass(holes > 0, holes, ids)
    legs = [i for i, size, (y, _) in zip(ids, sizes, centres) if size > 250 and y / darkest.shape[0] > 0.7]
    background |= np.isin(holes, legs)

    # 邊緣三個像素逐漸變透明，並減去混入的白色，避免出現白邊
    edge = ndimage.binary_dilation(background, iterations=3) & ~background
    alpha = np.where(background, 0.0, 1.0)
    alpha[edge] = np.clip((255 - darkest[edge]) / 70, 0, 1)
    soft = (alpha > 0.02) & (alpha < 1)
    share = alpha[soft][:, None]
    pixels[soft] = np.clip((pixels[soft] - 255 * (1 - share)) / share, 0, 255)

    result = Image.fromarray(np.dstack([pixels, alpha * 255]).astype("uint8"), "RGBA")
    return result.crop(result.getchannel("A").point(lambda v: 255 if v > 10 else 0).getbbox())


def prepare(job):
    source, target, kind = job
    width, height, margin = SPECS[kind]
    # 把接近白色的底提到純白，放在白卡上就看不到邊界
    image = Image.open(source).convert("RGB").point(lambda v: min(255, round(v * 255 / 251)))
    box = image.convert("L").point(lambda v: 255 if v < 246 else 0).getbbox()
    image = image.crop(box)
    if width is None:
        image.thumbnail((height, height), Image.LANCZOS)
        canvas = cut_out(image)
    else:
        room = (width * (1 - 2 * margin), height * (1 - 2 * margin))
        scale = min(room[0] / image.width, room[1] / image.height)
        image = image.resize((round(image.width * scale), round(image.height * scale)), Image.LANCZOS)
        canvas = Image.new("RGB", (width, height), "white")
        canvas.paste(image, ((width - image.width) // 2, (height - image.height) // 2))
    target.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(target, "WEBP", quality=86, method=6)
    return target.stat().st_size


if __name__ == "__main__":
    source_root, topic_root = Path(sys.argv[1]), Path(sys.argv[2])
    jobs = [
        (path, topic_root / kind / f"{path.stem}.webp", kind)
        for kind in SPECS
        for path in sorted((source_root / kind).glob("*"))
        if path.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}
    ]
    with Pool(4) as pool:
        sizes = pool.map(prepare, jobs)
    print(f"{len(sizes)} 張，共 {sum(sizes) / 1024 / 1024:.1f} MB")
