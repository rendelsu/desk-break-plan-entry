import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const text = `Do each day mid-morning; stop if anything hurts. Sit tall, feet flat.
Day 1 Neck/eyes (4 min): chin tucks 8x, ear-to-shoulder hold 20s/side, look far away 20s, blink slowly 10x.
Day 2 Shoulders (4 min): shoulder rolls 10 each way, chest opener with hands clasped behind back 20s, seated arm raises 8x.
Day 3 Back/hips (5 min): seated cat-cow 8x, figure-four stretch 30s/side, stand and march 60s.
Day 4 Posture (4 min): sit-to-stand 8x, shoulder-blade squeezes 10x5s, chin tucks 8x.
Day 5 Wrists/eyes (3 min): prayer stretch 20s, reverse prayer 20s, finger spreads 10x, distance gaze 20s.
Day 6 Breathing (4 min): box breathing 4 rounds (in 4, hold 4, out 4, hold 4), shoulder rolls 8x.
Day 7 Full reset (5 min): stand, calf raises 12x, side reach 20s/side, chest opener 20s, slow exhale 6 breaths.`;

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text, { mode: 0o644 });
