#!/usr/bin/env python3
"""Whisper 听写 + 翻译（供 scripts/sync-course-videos.mjs 调用）。

对每个视频产出两套带时间戳的逐字稿：

- ``zh`` —— 中文转写（``task="transcribe"``, ``language="zh"``）；
- ``en`` —— 英文翻译（``task="translate"``, ``language="en"``）。

两套时间戳来自**同一段音频**，所以英文字幕与视频严格对轨。

输出格式（JSON 数组）::

    [
      {"start": 0.0, "end": 3.2, "zh": "……", "en": "…"},
      …
    ]
"""

from __future__ import annotations

import json
import os
import sys

MODEL_DIR = os.environ.get("OE_WHISPER_MODEL_DIR", "/tmp/wm")
WHISPER_SIZE = os.environ.get("OE_WHISPER_SIZE", "small")


def build_model():
    from faster_whisper import WhisperModel

    # 本地模型目录优先——HF 的 ``download_root`` 会去联网重下，
    # 在慢速网络下会一直卡在半截的 ``.incomplete`` 上。
    local_dir = os.environ.get("OE_WHISPER_MODEL_DIR", "").strip()
    if local_dir and os.path.isfile(os.path.join(local_dir, "model.bin")):
        return _load(local_dir)

    return _load(WHISPER_SIZE)


def _load(source: str):
    """加载模型。

    Apple Silicon 上优先用 MPS（比 CPU 快一倍多），失败则回落 int8 CPU。
    """
    from faster_whisper import WhisperModel

    if os.environ.get("OE_WHISPER_DEVICE"):
        device = os.environ["OE_WHISPER_DEVICE"]
        compute = os.environ.get("OE_WHISPER_COMPUTE", "int8")
        return WhisperModel(
            source,
            device=device,
            compute_type=compute,
            local_files_only=True,
        )

    try:
        return WhisperModel(
            source,
            device="mps",
            compute_type="float16",
            local_files_only=True,
        )
    except Exception:
        return WhisperModel(
            source,
            device="cpu",
            compute_type="int8",
            local_files_only=True,
        )


def run(model, path: str, task: str, language: str):
    segments, _info = model.transcribe(
        path,
        task=task,
        language=language,
        beam_size=1,
        best_of=1,
        vad_filter=True,
        vad_parameters={"min_silence_duration_ms": 400},
        condition_on_previous_text=False,
    )
    out = []
    for seg in segments:
        text = (seg.text or "").strip()
        if not text:
            continue
        out.append(
            {
                "start": round(float(seg.start), 3),
                "end": round(float(seg.end), 3),
                "text": text,
            }
        )
    return out


def main() -> int:
    if len(sys.argv) < 2:
        print("usage: whisper_transcribe.py <video> <out.json>", file=sys.stderr)
        return 2

    video = sys.argv[1]
    out_path = sys.argv[2]

    model = build_model()

    zh = run(model, video, "transcribe", "zh")
    en = run(model, video, "translate", "en")

    # 中文与英文字幕段数不一定一致——按时间轴把中文挂到英文上。
    merged = []
    for i, seg in enumerate(en):
        zh_text = ""
        for zs in zh:
            if zs["start"] <= seg["start"] < zs["end"] + 0.35:
                zh_text = zs["text"]
                break
        if not zh_text and zh:
            zh_text = zh[min(i, len(zh) - 1)]["text"]
        merged.append(
            {
                "start": seg["start"],
                "end": seg["end"],
                "zh": zh_text,
                "en": seg["text"],
            }
        )

    payload = {
        "video": os.path.basename(video),
        "model": WHISPER_SIZE,
        "segments": merged,
        "zh_only": zh,
    }
    with open(out_path, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False, indent=1)
    print(f"segments={len(merged)} zh={len(zh)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
