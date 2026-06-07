# InsightFace Long-Distance Detection & Recognition Guide

*Last Updated: 2026-05-14*

This note summarizes practical adjustments for improving InsightFace-based detection and recognition when faces appear small (beyond ~2 m from the camera).

## 1. Baseline Requirements
- **Detector**: Prefer SCRFD 10G/2.5G over legacy RetinaFace for better small-face recall.
- **Recognizer**: 112×112 aligned crops using ArcFace/Glint360K weights.
- **Input Quality**: Source frames at ≥1080p (prefer 2K–4K). Downscale only after detection.

## 2. Detector Configuration
| Parameter | Recommended Setting | Rationale |
|-----------|---------------------|-----------|
| `det_size` | `(640, 640)` or `(960, 960)` | Larger inference window increases receptive field for small faces.
| `max_num` | `20` (or higher) | Prevents pruning valid detections in crowded scenes.
| `nms_thresh` | `0.4`–`0.5` | Reduces over-suppression of overlapping boxes at long distance.
| `scale_range` | Enable multi-scale pyramid, e.g. `[0.5, 1.0, 2.0]` | Increases recall on small faces.

### Sample Initialization (Python)
```python
import insightface
from insightface.app import FaceAnalysis

app = FaceAnalysis(name="buffalo_l", providers=["CUDAExecutionProvider", "CPUExecutionProvider"])
app.prepare(
    ctx_id=0,
    det_size=(960, 960),
    det_thresh=0.3,           # lower threshold to keep low-contrast faces
    max_num=40,
)
```

## 3. Crop & Padding Strategy
1. **Bounding Box Expansion**
   - Expand each detected box by 20–30 % (factor `1.2`–`1.3`) before landmark alignment to avoid cutting off hairline/chin.
   - Clamp to frame bounds to prevent empty pixels.
2. **Aspect Ratio Normalization**
   - Pad to a square before resizing to 112×112. Use neutral gray (RGB 127) instead of black to avoid contrast shifts.
3. **Landmark-Based Alignment**
   - Use the 5-point landmarks from InsightFace to compute similarity transform.
   - Recalculate crop after expansion so that landmarks remain centered.

### Helper Snippet
```python
import cv2
import numpy as np

def expand_and_align(face, frame, scale=1.25, target=112):
    bbox = np.array(face.bbox)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    cx, cy = bbox[0] + w / 2, bbox[1] + h / 2
    size = max(w, h) * scale

    x1 = int(max(cx - size / 2, 0))
    y1 = int(max(cy - size / 2, 0))
    x2 = int(min(cx + size / 2, frame.shape[1]))
    y2 = int(min(cy + size / 2, frame.shape[0]))

    crop = frame[y1:y2, x1:x2]
    pad_color = [127, 127, 127]
    crop = letterbox(crop, target, color=pad_color)  # implement square padding

    aligned = app.models["recognition"].get(ctx_id=0).crop_align(crop, face.landmark_2d_106)
    return aligned
```

## 4. Signal Enhancement for Distant Faces
- **Super-Resolution**: Run lightweight GAN (e.g., GFPGAN) or ESRGAN on the expanded crop before recognition.
- **Temporal Accumulation**: Fuse multiple frames using optical flow to increase signal-to-noise for static subjects.
- **Noise Reduction**: Apply bilateral or non-local means filtering prior to detection to counter compression artifacts.

## 5. Threshold Tuning
- Lower detection thresholds when operating at long range and re-score using recognition cosine similarity.
- Maintain two-tier validation: detection confidence ≥0.25 (long range) and recognition cosine similarity ≥0.33 (tune with validation set).

## 6. Operational Tips
- Capture calibration set at target distances for empirical tuning.
- Monitor false positives from background faces; integrate region-of-interest mask if camera covers wide areas.
- Log pre/post-crop sizes to identify cases where face occupies <5 % of frame—consider repositioning camera or increasing zoom for those scenes.

## 7. Next Steps for This Project
1. Validate current pipeline (once implemented) against long-distance video samples.
2. Implement crop expansion utility in the preprocessing module.
3. Add configuration hooks (YAML/JSON) for detector thresholds and padding factors.
4. Record empirical precision/recall per distance bucket (1 m increments) to guide future tuning.
