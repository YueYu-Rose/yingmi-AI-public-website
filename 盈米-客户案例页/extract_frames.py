import imageio.v2 as imageio
from PIL import Image
import os

SRC = r"C:/Users/user1/Downloads/20260728170205-客户案例 _ 盈米 AI 开放平台 和另外 6 个页面 - 个人 - Microsoft_ Edge-视频-1.mp4"
OUT = r"F:/WorkBuddy/MyFiles/video_frames"
os.makedirs(OUT, exist_ok=True)

reader = imageio.get_reader(SRC)
meta = reader.get_meta_data()
print("META:", meta)
duration = meta.get('duration')
fps = meta.get('fps')
size = meta.get('size')
print("duration=", duration, "fps=", fps, "size=", size)

try:
    n = reader.count_frames()
except Exception:
    n = int(round(duration * fps))
print("total_frames=", n)

target = 40
step = max(1, n // target)
idxs = list(range(0, n, step))
idxs = idxs[:target]
print("extract_count=", len(idxs))

saved = []
for i, idx in enumerate(idxs):
    frame = reader.get_data(idx)  # HWC uint8
    img = Image.fromarray(frame).convert("RGB")
    w, h = img.size
    scale = min(1.0, 1100.0 / w)
    if scale < 1:
        img = img.resize((int(w * scale), int(h * scale)))
    outp = os.path.join(OUT, f"f{i:02d}_{idx:06d}.jpg")
    img.save(outp, "JPEG", quality=80)
    saved.append(outp)
reader.close()
print("SAVED:")
for s in saved:
    print(s)
print("DONE")
