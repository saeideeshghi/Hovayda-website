# Font outline correction

Peyda and Kalameh source fonts contain overlapping glyph contours. A local comparison reproduced cutouts in Persian glyphs (including چ). fontTools.ttLib.removeOverlaps with skia-pathops unified the outlines into separate *-clean.ttf copies. Original font files remain intact. Both CSS faces and font preloads now reference the corrected copies. Visual comparison confirmed the missing strokes in چرا هویدا were restored.

Build passed. Browser loaded both font faces; layouts checked at 390, 768, 1280 and 1920 pixels without horizontal overflow. Changes are local only.
