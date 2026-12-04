window.ALT_SHOTS = {
 "updated": "2026-12-04",
 "shots": [
  {
   "id": "S1",
   "comment": "33, #40",
   "timecode": "10:32.03 and 10:34.13",
   "title": "The whale eats Alex's character",
   "note": "#33: \"Need AI shot of the whale killing him here while swimming\"   #40: \"AI SHOT: In-game shot of the whale that alex was seeing come up to him and eat him and kill him with the \"WASTED\" Gta 6 death screen once it happens\"",
   "timeline": "A placeholder card, \"ai whale kill here\", is on from 10:32.5 to 10:35.0 (about 3 s). Before it, from 10:28, Alex's character swims under water with the red low-health tint and the whale's pale shape below him. After it, at 10:36, he stands at the hospital.",
   "plan": "The whale rises under him and swallows him whole, then the game's death screen: a HUD-free death camera that drains from red to grey, then a hard cut to the red screen with \"wasted\". Three generators. Kling 4.0 and Seedance 2.5 each edit the real 8 s of his run where the real whale passes over him (34:10 to 34:18 of his capture), with one change. MAGI-2 runs from a real start frame (34:10) to a real end frame (34:14).",
   "flags": [
    "Kept off this page: the real 8 s clip and the two real frames, which come from a raw team capture.",
    "The game's real wasted screen (34:22 of the capture) shows his body floating, which a swallowed swimmer would not leave. So the death screen here is built over each take's own last frame, with the game's own lettering.",
    "The Kling and Seedance takes play without sound on this page: the edit models kept the capture's own sound (music). Copies with that sound are in the working folder (final/r3)."
   ],
   "refs": [
    {
     "src": "img/S1_cut_1032_0.jpg",
     "cap": "The cut at 10:32.0, just before the card: he swims, the whale's shape below him (facecam cropped out)"
    },
    {
     "src": "img/S1_cut_1033_0.jpg",
     "cap": "The cut at 10:33.0: the placeholder card"
    }
   ],
   "takes": [
    {
     "key": "S1_thewhaleswallowshim_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "The whale swallows him",
     "status": "pick",
     "file": "clips/S1_thewhaleswallowshim_seedance25_1_1080p.mp4",
     "poster": "posters/S1_thewhaleswallowshim_seedance25_1_1080p.jpg",
     "seconds": 7.7,
     "res": "1920x1080",
     "bytes": 11487590,
     "route": "Seedance 2.5 Edit on the real 8 s clip, made at 720p, scaled to 1080 and set to 29.97 at real speed (231 frames)",
     "review": "The most realistic of the three. The real clip carries the swim and the camera. The whale's baleen mouth (no teeth, as on a real humpback) closes over him from about 1.5 to 3.5 s, its throat grooves and tail pass over, and the water is empty from about 6 s. Weak points: the whale's white belly is already under him at 0 s, where the real clip starts without it; made at 720p, so it is softer than the other two. No sound on this page (the capture's own music). AI-generated insert, not real gameplay.",
     "cost": "61 credits (Seedance 2.5 Edit bills the whole 8 s clip, 720p)",
     "fps": "29.97",
     "assets": [],
     "prompt": "Edit this gameplay video with one change only: the huge whale rising from the deep under the swimming man opens its enormous jaws and swallows him whole.\n\nThe video is 8 seconds of unedited third-person gameplay from a photorealistic modern open-world action video game. The camera looks down at the swimmer from just above and behind him while he swims down into deep blue water; the humpback whale is below him, rising, its long head pointing to the top of the frame.\n\nTiming of the change:\n0 to 2.5 seconds: exactly as in the video. The whale rises under him, its pale throat grooves and long pectoral fins visible below his body.\n2.5 to 4 seconds: the whale's lower jaw drops wide open beneath him, a dark cavern far bigger than he is, and the whale surges up around him. He is engulfed from below, his legs last, and the huge jaws close over him in one motion.\n4 to 8 seconds: the closed whale fills the frame and glides on past the camera, exactly as its dark body and tail pass in the video. The swimmer is gone: only bubbles and drifting particles remain in the dark blue water.\n\nThe whale stays the same whale as in the video: same size, same grey-blue skin, same knobbly head and long fins. There is only one whale. Nobody else appears.\n\nEverything else stays exactly as it is in the video, frame for frame: the camera movement with every small drift and correction, the deep blue underwater light, the red low-health vignette around the edges of the screen, and the on-screen game interface (red health bar and teal breath bar top left; red compass strip at the top with W and E, a green waypoint pin, \"2.56 mi\" under it, a green house icon and red cross markers below it; a red X marker on the right; six wanted stars top right with two small red icons under them; pink rounded minimap bottom left; \"DIVE\" and \"SURFACE\" button prompts bottom right). The HUD stays fixed on the screen and keeps its exact shape and text. Before he is swallowed the swimmer is the same man as in the video: maroon board shorts and a dark backpack with orange straps.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no music. Keep the original game sound, with a deep rushing of water as the jaws close.",
     "promptFile": "prompts/S1_whale_edit_v1.txt"
    },
    {
     "key": "S1_thewhaleswallowshim_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "The whale swallows him",
     "status": "alt",
     "file": "clips/S1_thewhaleswallowshim_kling40_1_1080p.mp4",
     "poster": "posters/S1_thewhaleswallowshim_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 8710528,
     "route": "Kling 4.0 Edit video on the real 8 s clip, 1080p at 24 fps, set to 29.97 at real speed (240 frames)",
     "review": "The weakest of the three. The real clip runs almost untouched to about 3.75 s, then a whale surfaces and swallows him at about 5 to 5.5 s. Weak points: the whale looks cartoonish and has shark teeth (a humpback has none), and the shot ends on a cartoon whale face and eye. No sound on this page (the capture's own music). AI-generated insert, not real gameplay.",
     "cost": "36 credits (8 s at 1080p, 4.5 a second)",
     "fps": "29.97",
     "assets": [],
     "prompt": "Edit this gameplay video with one change only: the huge whale rising from the deep under the swimming man opens its enormous jaws and swallows him whole.\n\nThe video is 8 seconds of unedited third-person gameplay from a photorealistic modern open-world action video game. The camera looks down at the swimmer from just above and behind him while he swims down into deep blue water; the humpback whale is below him, rising, its long head pointing to the top of the frame.\n\nTiming of the change:\n0 to 2.5 seconds: exactly as in the video. The whale rises under him, its pale throat grooves and long pectoral fins visible below his body.\n2.5 to 4 seconds: the whale's lower jaw drops wide open beneath him, a dark cavern far bigger than he is, and the whale surges up around him. He is engulfed from below, his legs last, and the huge jaws close over him in one motion.\n4 to 8 seconds: the closed whale fills the frame and glides on past the camera, exactly as its dark body and tail pass in the video. The swimmer is gone: only bubbles and drifting particles remain in the dark blue water.\n\nThe whale stays the same whale as in the video: same size, same grey-blue skin, same knobbly head and long fins. There is only one whale. Nobody else appears.\n\nEverything else stays exactly as it is in the video, frame for frame: the camera movement with every small drift and correction, the deep blue underwater light, the red low-health vignette around the edges of the screen, and the on-screen game interface (red health bar and teal breath bar top left; red compass strip at the top with W and E, a green waypoint pin, \"2.56 mi\" under it, a green house icon and red cross markers below it; a red X marker on the right; six wanted stars top right with two small red icons under them; pink rounded minimap bottom left; \"DIVE\" and \"SURFACE\" button prompts bottom right). The HUD stays fixed on the screen and keeps its exact shape and text. Before he is swallowed the swimmer is the same man as in the video: maroon board shorts and a dark backpack with orange straps.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no music. Keep the original game sound, with a deep rushing of water as the jaws close.",
     "promptFile": "prompts/S1_whale_edit_v1.txt"
    },
    {
     "key": "S1_thewhaleswallowshim_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "The whale swallows him",
     "status": "alt",
     "file": "clips/S1_thewhaleswallowshim_magi2_1_1080p.mp4",
     "poster": "posters/S1_thewhaleswallowshim_magi2_1_1080p.jpg",
     "seconds": 4.3,
     "res": "1920x1080",
     "bytes": 6137103,
     "route": "MAGI-2 start and end frames (real frames of the capture at 34:10 and 34:14, kept off this page), 5.2 s at 25 fps played frame for frame at 29.97 (130 frames, 4.3 s)",
     "review": "The whale rises under him, its mouth opens wide around him from about 1.5 to 2.5 s and closes at 2.75 s, then its throat grooves pass from 3 s. Weak points: the closed jaw is covered in round bumps and looks drawn rather than real; a brown smear on the throat at about 3 to 3.25 s; he reappears lying on the whale's back from about 4.25 s (the real end frame shows him there), so the WASTED version ends at 3.5 s. Its own generated sound, no speech (checked by transcript). AI-generated insert, not real gameplay.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [],
     "prompt": "A huge humpback whale rises from the deep under a swimming man and swallows him whole: 5 seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved): the swimmer in maroon board shorts with a dark backpack with orange straps, arms spread, seen from above and behind as he swims down. Below him the humpback whale: grey-blue skin, knobbly head, pale throat grooves, very long pectoral fins, many times his size. It is a whale, not a shark and not a sea monster. There is only one whale.\n\nSETTING (must be preserved): deep open water, dark blue, light fading with depth, drifting particles and a few rising bubbles. Nothing appears or disappears and nobody else enters the frame.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS): the swimmer uses the game's own canned swim stroke at full game speed, a little stiff, no easing. The whale moves with slow, heavy power.\n\nCAMERA: the game's own third-person follow camera, just above and behind the swimmer, drifting and correcting slightly the way it does in the start frame. No cuts, no zoom, no orbit, no rack focus.\n\nACTION WITH TIMING:\n0 to 1.5 seconds: the whale rises straight up beneath him, its head growing larger under his body.\n1.5 to 3 seconds: its lower jaw drops open into a dark cavern far bigger than he is and the whale surges up around him. He is engulfed from below, legs last, and the huge jaws close over him.\n3 to 5 seconds: the whale's closed dark bulk fills the frame and slides past the camera, its fin and tail edge sweeping across, exactly as in the end frame. The swimmer is gone.\n\nLOOK: real-time game rendering at 30 frames per second, every frame hard and distinct, no motion blur, everything in focus, slightly soft console capture. A red low-health vignette darkens all four edges of the screen for the whole shot. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO: muffled underwater game sound, a deep rush of water as the jaws close. Nobody speaks. No subtitles and no background music.\n\nHUD: the on-screen game interface from the start frame stays fixed on the screen for the whole shot and keeps its exact shape: red health bar and teal breath bar top left; red compass strip at the top with W and E, a green waypoint pin, \"2.56 mi\" under it, a green house icon and red cross markers; six wanted stars top right with two small red icons; pink rounded minimap bottom left; \"DIVE\" and \"SURFACE\" button prompts bottom right.",
     "promptFile": "prompts/S1_whale_magi_v1.txt"
    },
    {
     "key": "S1_withthegameswastedscreennote40_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "With the game's WASTED screen (note #40)",
     "status": "pick",
     "file": "clips/S1_withthegameswastedscreennote40_seedance25_1_1080p.mp4",
     "poster": "posters/S1_withthegameswastedscreennote40_seedance25_1_1080p.jpg",
     "seconds": 11.2,
     "res": "1920x1080",
     "bytes": 16326783,
     "route": "The whole take (231 frames), then 30 frames of death camera and 75 frames of the WASTED screen, built with ffmpeg (no generator); 336 frames",
     "review": "Ends the take the way the game does: a hard cut to its last frame with the HUD cleared, drained from red to grey over about a second, then a hard cut to the red screen with the game's own lowercase \"wasted\" lettering (keyed from the real screen at 34:22 of the capture) for 2.5 s. No flaw seen in the ending itself. Silent. AI-generated insert, not real gameplay.",
     "cost": "Nothing more: the death screen is built locally",
     "fps": "29.97",
     "assets": [],
     "prompt": "Edit this gameplay video with one change only: the huge whale rising from the deep under the swimming man opens its enormous jaws and swallows him whole.\n\nThe video is 8 seconds of unedited third-person gameplay from a photorealistic modern open-world action video game. The camera looks down at the swimmer from just above and behind him while he swims down into deep blue water; the humpback whale is below him, rising, its long head pointing to the top of the frame.\n\nTiming of the change:\n0 to 2.5 seconds: exactly as in the video. The whale rises under him, its pale throat grooves and long pectoral fins visible below his body.\n2.5 to 4 seconds: the whale's lower jaw drops wide open beneath him, a dark cavern far bigger than he is, and the whale surges up around him. He is engulfed from below, his legs last, and the huge jaws close over him in one motion.\n4 to 8 seconds: the closed whale fills the frame and glides on past the camera, exactly as its dark body and tail pass in the video. The swimmer is gone: only bubbles and drifting particles remain in the dark blue water.\n\nThe whale stays the same whale as in the video: same size, same grey-blue skin, same knobbly head and long fins. There is only one whale. Nobody else appears.\n\nEverything else stays exactly as it is in the video, frame for frame: the camera movement with every small drift and correction, the deep blue underwater light, the red low-health vignette around the edges of the screen, and the on-screen game interface (red health bar and teal breath bar top left; red compass strip at the top with W and E, a green waypoint pin, \"2.56 mi\" under it, a green house icon and red cross markers below it; a red X marker on the right; six wanted stars top right with two small red icons under them; pink rounded minimap bottom left; \"DIVE\" and \"SURFACE\" button prompts bottom right). The HUD stays fixed on the screen and keeps its exact shape and text. Before he is swallowed the swimmer is the same man as in the video: maroon board shorts and a dark backpack with orange straps.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no music. Keep the original game sound, with a deep rushing of water as the jaws close.",
     "promptFile": "prompts/S1_whale_edit_v1.txt"
    },
    {
     "key": "S1_withthegameswastedscreennote40_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "With the game's WASTED screen (note #40)",
     "status": "alt",
     "file": "clips/S1_withthegameswastedscreennote40_kling40_1_1080p.mp4",
     "poster": "posters/S1_withthegameswastedscreennote40_kling40_1_1080p.jpg",
     "seconds": 11.5,
     "res": "1920x1080",
     "bytes": 12824241,
     "route": "The whole take (240 frames), then 30 frames of death camera and 75 frames of the WASTED screen, built with ffmpeg (no generator); 345 frames",
     "review": "Same ending as the others, over the take's last frame (the cartoon whale face). Weak point: faint streaks at the top where the HUD was cleared. Silent. AI-generated insert, not real gameplay.",
     "cost": "Nothing more: the death screen is built locally",
     "fps": "29.97",
     "assets": [],
     "prompt": "Edit this gameplay video with one change only: the huge whale rising from the deep under the swimming man opens its enormous jaws and swallows him whole.\n\nThe video is 8 seconds of unedited third-person gameplay from a photorealistic modern open-world action video game. The camera looks down at the swimmer from just above and behind him while he swims down into deep blue water; the humpback whale is below him, rising, its long head pointing to the top of the frame.\n\nTiming of the change:\n0 to 2.5 seconds: exactly as in the video. The whale rises under him, its pale throat grooves and long pectoral fins visible below his body.\n2.5 to 4 seconds: the whale's lower jaw drops wide open beneath him, a dark cavern far bigger than he is, and the whale surges up around him. He is engulfed from below, his legs last, and the huge jaws close over him in one motion.\n4 to 8 seconds: the closed whale fills the frame and glides on past the camera, exactly as its dark body and tail pass in the video. The swimmer is gone: only bubbles and drifting particles remain in the dark blue water.\n\nThe whale stays the same whale as in the video: same size, same grey-blue skin, same knobbly head and long fins. There is only one whale. Nobody else appears.\n\nEverything else stays exactly as it is in the video, frame for frame: the camera movement with every small drift and correction, the deep blue underwater light, the red low-health vignette around the edges of the screen, and the on-screen game interface (red health bar and teal breath bar top left; red compass strip at the top with W and E, a green waypoint pin, \"2.56 mi\" under it, a green house icon and red cross markers below it; a red X marker on the right; six wanted stars top right with two small red icons under them; pink rounded minimap bottom left; \"DIVE\" and \"SURFACE\" button prompts bottom right). The HUD stays fixed on the screen and keeps its exact shape and text. Before he is swallowed the swimmer is the same man as in the video: maroon board shorts and a dark backpack with orange straps.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no music. Keep the original game sound, with a deep rushing of water as the jaws close.",
     "promptFile": "prompts/S1_whale_edit_v1.txt"
    },
    {
     "key": "S1_withthegameswastedscreennote40_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "With the game's WASTED screen (note #40)",
     "status": "alt",
     "file": "clips/S1_withthegameswastedscreennote40_magi2_1_1080p.mp4",
     "poster": "posters/S1_withthegameswastedscreennote40_magi2_1_1080p.jpg",
     "seconds": 7.0,
     "res": "1920x1080",
     "bytes": 8869647,
     "route": "The take's first 105 frames (before he reappears on the whale's back), then 30 frames of death camera and 75 frames of the WASTED screen, built with ffmpeg (no generator); 210 frames",
     "review": "Same ending as the others, cut in at 3.5 s while he is inside the whale. Weak points: faint streaks at the top where the HUD was cleared, and a small purple icon left at the right edge of the red screen. Silent. AI-generated insert, not real gameplay.",
     "cost": "Nothing more: the death screen is built locally",
     "fps": "29.97",
     "assets": [],
     "prompt": "A huge humpback whale rises from the deep under a swimming man and swallows him whole: 5 seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved): the swimmer in maroon board shorts with a dark backpack with orange straps, arms spread, seen from above and behind as he swims down. Below him the humpback whale: grey-blue skin, knobbly head, pale throat grooves, very long pectoral fins, many times his size. It is a whale, not a shark and not a sea monster. There is only one whale.\n\nSETTING (must be preserved): deep open water, dark blue, light fading with depth, drifting particles and a few rising bubbles. Nothing appears or disappears and nobody else enters the frame.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS): the swimmer uses the game's own canned swim stroke at full game speed, a little stiff, no easing. The whale moves with slow, heavy power.\n\nCAMERA: the game's own third-person follow camera, just above and behind the swimmer, drifting and correcting slightly the way it does in the start frame. No cuts, no zoom, no orbit, no rack focus.\n\nACTION WITH TIMING:\n0 to 1.5 seconds: the whale rises straight up beneath him, its head growing larger under his body.\n1.5 to 3 seconds: its lower jaw drops open into a dark cavern far bigger than he is and the whale surges up around him. He is engulfed from below, legs last, and the huge jaws close over him.\n3 to 5 seconds: the whale's closed dark bulk fills the frame and slides past the camera, its fin and tail edge sweeping across, exactly as in the end frame. The swimmer is gone.\n\nLOOK: real-time game rendering at 30 frames per second, every frame hard and distinct, no motion blur, everything in focus, slightly soft console capture. A red low-health vignette darkens all four edges of the screen for the whole shot. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO: muffled underwater game sound, a deep rush of water as the jaws close. Nobody speaks. No subtitles and no background music.\n\nHUD: the on-screen game interface from the start frame stays fixed on the screen for the whole shot and keeps its exact shape: red health bar and teal breath bar top left; red compass strip at the top with W and E, a green waypoint pin, \"2.56 mi\" under it, a green house icon and red cross markers; six wanted stars top right with two small red icons; pink rounded minimap bottom left; \"DIVE\" and \"SURFACE\" button prompts bottom right.",
     "promptFile": "prompts/S1_whale_magi_v1.txt"
    }
   ]
  },
  {
   "id": "S2",
   "comment": "36, #41",
   "timecode": "10:54.03 and 10:55.23",
   "title": "An alligator eats Kat's character",
   "note": "#36: \"Needs Ai shot of an alligator swimming up to GTA characcter and just starts eating them\"   #41: \"AI SHOT: In-Game GTA6 look Make it look like the alligator comes along and eats the character\"",
   "timeline": "A placeholder card, \"ai gator kill here\", is on from 10:53.5 to 11:07.5 (about 14.5 s, longer than a kill needs: the insert's length is the editor's call). Kat's character is at the swamp's edge at night under the red low-health tint, six stars, pistol 12/0, wading in from 10:53.5. From 11:04 the card stays on over her character by a lit building, which is not in this stretch of her capture.",
   "plan": "An alligator swims up while he wades and takes him under. Kling 4.0 and Seedance 2.5 each edit the real 8 s of her run that the card covers (23:07 to 23:15 of her capture) with one change, with crops of the game's own alligator as references. MAGI-2 runs between two stills that Nano Banana 2.1 made from the real frame at 23:09 (start: him wading, the alligator ahead; end: it has him).",
   "flags": [
    "Kept off this page: the real clip, the real frame and the alligator reference crops (a raw team capture and research frames).",
    "The Kling and Seedance takes play without sound on this page: the edit models kept the capture's own sound, Kat's voice included (checked by transcript). Copies with that sound are in the working folder (final/r3)."
   ],
   "refs": [
    {
     "src": "img/S2_cut_1051_0.jpg",
     "cap": "The cut at 10:51.0: her character in the swamp scrub (facecam cropped out)"
    },
    {
     "src": "img/S2_cut_1054_0.jpg",
     "cap": "The cut at 10:54.0: the placeholder card over the wade"
    }
   ],
   "takes": [
    {
     "key": "S2_thealligatortakeshim_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "The alligator takes him",
     "status": "pick",
     "file": "clips/S2_thealligatortakeshim_kling40_1_1080p.mp4",
     "poster": "posters/S2_thealligatortakeshim_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 11447435,
     "route": "Kling 4.0 Edit video on the real 8 s clip with two crops of the game's own alligator as references, 1080p at 24 fps, set to 29.97 at real speed (240 frames)",
     "review": "The most faithful of the three. The real wade runs to about 5 s with the real camera and HUD. The alligator then bursts in from the right at about 5.25 s, its jaws close on him, and it rolls him under from about 6 to 7.5 s, leaving churned water. Weak point: the attack is only the last 2.75 s, so the swim-up the note asks for is short. No sound on this page (the capture's own sound, her voice included). AI-generated insert, not real gameplay.",
     "cost": "36 credits (8 s at 1080p, 4.5 a second)",
     "fps": "29.97",
     "assets": [],
     "prompt": "Edit this gameplay video with one change only: a large alligator swims up to the wading man and eats him.\n\nThe video is 8 seconds of unedited third-person gameplay from a photorealistic modern open-world action video game, at night in a swamp. The game's follow camera is behind the man as he wades knee-deep through dark still water toward mangroves and tall reeds, a pistol in his right hand. A red low-health vignette darkens the edges of the screen.\n\nTiming of the change:\n0 to 2 seconds: exactly as in the video. He wades forward through the dark water.\n2 to 3.5 seconds: the alligator's head and the ridged armour of its back break the surface a few metres ahead of him, slightly to the left, and it swims straight at him fast, a V-shaped wake spreading behind it.\n3.5 to 4.5 seconds: it lunges out of the water, its jaws clamp around his waist and he is knocked off his feet.\n4.5 to 6.5 seconds: it rolls and drags him under in a burst of churning dark water and spray. His pistol drops.\n6.5 to 8 seconds: only churned, rippling water remains where he stood. The camera keeps following that spot the way it does in the video.\n\nThe alligator is the game's own alligator, as in the reference images: dark olive-grey armoured hide with rows of ridges along its back and tail, a broad rounded snout, about four metres long, at real size next to the man. Take from the reference images only the alligator's shape, hide and size; ignore the people, the light, the brown water and the interface in them. There is only one alligator. Nobody else appears.\n\nEverything else stays exactly as it is in the video, frame for frame: the camera movement with every bob and small correction, the night light, the mangroves, reeds and water, the red low-health vignette, and the on-screen game interface (red health bar and teal stamina bar top left; red compass strip at the top with S, W and N and a round marker at its centre; three white wanted stars top right with three faint ones beside them, three small red icons under them, \"12 0\" ammo and a pistol icon; pink rounded minimap bottom left; a small aiming cross at the centre). The HUD stays fixed on the screen and keeps its exact shape and text. Before he is taken the man is the same man as in the video: dark grey t-shirt, dark trousers, short hair.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no music. Keep the original game sound, with a heavy splash and thrashing water when it strikes.",
     "promptFile": "prompts/S2_gator_edit_v1.txt"
    },
    {
     "key": "S2_thealligatortakeshim_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "The alligator takes him",
     "status": "alt",
     "file": "clips/S2_thealligatortakeshim_magi2_1_1080p.mp4",
     "poster": "posters/S2_thealligatortakeshim_magi2_1_1080p.jpg",
     "seconds": 5.1,
     "res": "1920x1080",
     "bytes": 8641883,
     "route": "MAGI-2 between two Nano Banana 2.1 stills made from the real frame at 23:09, 6.2 s at 25 fps played frame for frame at 29.97 (154 frames, 5.1 s)",
     "review": "The alligator swims at him with a wake from the first frame, opens its jaws at about 1.75 s, hits him at about 2 s and rolls him in heavy spray until 3.5 s. Weak points: from about 3.75 s to the end he is beside it with an arm up, not in its jaws; both stills are cleaner and brighter than the real footage and lost the three faint stars. Its own generated sound, no speech (checked by transcript). AI-generated insert, not real gameplay.",
     "cost": "19 credits (15 for 6 s at 1080p, 2 for each still)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S2_gator_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1 edit of the real frame at 23:09 of the capture (that frame stays off this page): one change, the alligator in the water ahead of him.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic modern open-world action video game, and keep everything exactly as it is: the man wading knee-deep away from the camera in his dark grey t-shirt and dark trousers with a pistol in his right hand, his pose and size, the dark still swamp water, the reeds, the mangroves and the night sky, the light, the camera position and framing, the red low-health vignette around the edges, and every element of the on-screen interface.\n\nOne change only: a large alligator is in the water ahead of him, swimming toward him.\n\nWHAT EACH IMAGE IS FOR: Image 1 is the frame to edit. Images 2 and 3 show the game's own alligator in daylight: take from them only the alligator's shape, head, hide and size. Ignore the people, the brown water, the daylight and the interface in them.\n\nTHE CHANGE:\n1. The alligator is in the dark water about four metres in front of the man and a little to the left of him, facing him, swimming straight at him.\n2. Only its eyes, its broad rounded snout and the ridged armour along its back and tail show above the surface; the rest is a dark shape just under the water.\n3. Its length from snout to tail tip is a little more than twice the man's height, at real scale for its distance from the camera.\n4. A low V-shaped wake spreads behind its head in the still water, lit faintly by the night sky.\n5. It is dark olive-grey and lit by the same dim night light and red vignette as the rest of the frame: no bright highlights, no daylight colours.\n\nHUD: keep every element of the interface in image 1 exactly as it is, letter for letter and pixel for pixel: the red health bar and teal stamina bar top left, the red compass strip at the top with S, W and N and the round marker at its centre, the three white stars and three faint stars top right with the three small red icons under them, \"12 0\" and the pistol icon, the pink rounded minimap bottom left with its arrow, and the small aiming cross at the centre. Do not add, remove or change any text or icon. Do not add a bar under the minimap.",
       "platePromptFile": "prompts/S2_gator_start_plate_v1.txt"
      },
      {
       "file": "assets/S2_gator_end.jpg",
       "role": "End frame",
       "note": "Nano Banana 2.1 edit of the start frame: the alligator has him. The HUD was copied back from the start frame so it cannot drift.",
       "platePrompt": "Edit the first image, a third-person gameplay frame from a photorealistic modern open-world action video game, and keep everything exactly as it is: the dark still swamp water, the reeds, the mangroves and the night sky, the light, the camera position and framing, the red low-health vignette around the edges, and every element of the on-screen interface.\n\nThe change: the alligator has taken the man. This is the last frame of the moment it drags him under.\n\nWHAT EACH IMAGE IS FOR: Image 1 is the frame to edit. Images 2 and 3 show the game's own alligator in daylight: take from them only the alligator's shape, head, hide and size. Ignore the people, the brown water, the daylight and the interface in them.\n\nTHE CHANGE:\n1. The man is no longer standing. Where he stood, a burst of churning white and dark water and spray rises about to the height his waist was.\n2. In the middle of the churning water the alligator's broad rounded snout and one eye break the surface, its jaws closed around the man's dark grey t-shirt at his waist; only his shoulders and one arm show above the water, the rest of him is under. His pistol is gone.\n3. The alligator's ridged dark olive-grey back and the end of its tail show just under the surface behind it, about four metres long in all, at real scale for its distance from the camera.\n4. Rings of ripples spread outward across the still water from the spot.\n5. Everything is lit by the same dim night light and red vignette as the rest of the frame: no bright highlights, no daylight colours, no blood.\n\nHUD: keep every element of the interface in image 1 exactly as it is, letter for letter and pixel for pixel: the red health bar and teal stamina bar top left, the red compass strip at the top with S, W and N and the round marker at its centre, the three white stars and three faint stars top right with the three small red icons under them, \"12 0\" and the pistol icon, the pink rounded minimap bottom left with its arrow, and the small aiming cross at the centre. Do not add, remove or change any text or icon. Do not add a bar under the minimap.",
       "platePromptFile": "prompts/S2_gator_end_plate_v1.txt"
      }
     ],
     "prompt": "A large alligator swims up to a man wading through a swamp at night and drags him under: 6 seconds of unedited third-person gameplay captured straight off the console from a photorealistic modern open-world action video game. The shot continues exactly from the start frame and ends exactly on the end frame. One continuous shot, no cut.\n\nSUBJECTS (identity must be preserved): the man in a dark grey t-shirt and dark trousers with short hair and a pistol in his right hand, seen from behind as he wades knee-deep. The alligator ahead of him in the water: dark olive-grey armoured hide, ridges along its back and tail, broad rounded snout, about four metres long, at real size next to him, exactly as in the start and end frames. It is an alligator, not a crocodile, not a dinosaur, not a lizard. There is only one of it.\n\nSETTING (must be preserved): dark still swamp water, tall reeds on the left, mangroves ahead, a dim night sky. Nothing appears or disappears and nobody else enters the frame.\n\nHOW THEY MOVE (VIDEO GAME CHARACTERS, NOT FILMED ACTORS): the man uses the game's own canned wading walk at full game speed, a little stiff, with no slow easing. The alligator moves in fast, powerful bursts.\n\nCAMERA: the game's own third-person follow camera, behind the man at shoulder height, bobbing and correcting slightly as he wades. No cuts, no zoom, no orbit, no rack focus.\n\nACTION WITH TIMING:\n0 to 1.5 seconds: he keeps wading forward; the alligator swims straight at him, a V-shaped wake behind its head.\n1.5 to 2.5 seconds: it lunges out of the water and its jaws close around his waist; he is knocked off his feet.\n2.5 to 4.5 seconds: it rolls and pulls him down in a burst of churning water and spray.\n4.5 to 6 seconds: only his shoulders and one arm show in the churning water, the alligator's snout locked on him, ripples spreading, exactly as in the end frame.\n\nLOOK: real-time game rendering at 30 frames per second, every frame hard and distinct, no motion blur, everything in focus, slightly soft console capture. A red low-health vignette darkens the edges of the screen for the whole shot. Not a film, not a trailer, not a cutscene: no depth of field, no lens flare, no film grain, no colour grade.\n\nAUDIO: swamp night sounds, a heavy splash and thrashing water when it strikes. Nobody speaks. No subtitles and no background music.\n\nHUD: the on-screen game interface from the start frame stays fixed on the screen for the whole shot and keeps its exact shape: red health bar and teal stamina bar top left; red compass strip at the top with S, W and N and a round marker at its centre; three white wanted stars and three faint ones top right with three small red icons under them, \"12 0\" and a pistol icon; pink rounded minimap bottom left; a small aiming cross at the centre.",
     "promptFile": "prompts/S2_gator_magi_v1.txt"
    },
    {
     "key": "S2_thealligatortakeshim_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "The alligator takes him",
     "status": "alt",
     "file": "clips/S2_thealligatortakeshim_seedance25_1_1080p.mp4",
     "poster": "posters/S2_thealligatortakeshim_seedance25_1_1080p.jpg",
     "seconds": 7.7,
     "res": "1920x1080",
     "bytes": 14567254,
     "route": "Seedance 2.5 Edit on the same clip and references, made at 720p, scaled to 1080 and set to 29.97 at real speed (231 frames)",
     "review": "The clearest strike. The alligator shows far off at about 2.25 s and swims straight at him, its jaws close on him at about 4.5 s, he is gone under the water by 5 s and it swims off; the water is empty from about 6 s. Weak points: at about 4 s it rears almost upright out of the water, which an alligator does not do; at 4.5 s the red low-health tint drops, the camera sinks and the wanted stars change; a bright moon glint on the water from 5 s; made at 720p. No sound on this page (the capture's own sound, her voice included). AI-generated insert, not real gameplay.",
     "cost": "61 credits (Seedance 2.5 Edit bills the whole 8 s clip, 720p)",
     "fps": "29.97",
     "assets": [],
     "prompt": "Edit this gameplay video with one change only: a large alligator swims up to the wading man and eats him.\n\nThe video is 8 seconds of unedited third-person gameplay from a photorealistic modern open-world action video game, at night in a swamp. The game's follow camera is behind the man as he wades knee-deep through dark still water toward mangroves and tall reeds, a pistol in his right hand. A red low-health vignette darkens the edges of the screen.\n\nTiming of the change:\n0 to 2 seconds: exactly as in the video. He wades forward through the dark water.\n2 to 3.5 seconds: the alligator's head and the ridged armour of its back break the surface a few metres ahead of him, slightly to the left, and it swims straight at him fast, a V-shaped wake spreading behind it.\n3.5 to 4.5 seconds: it lunges out of the water, its jaws clamp around his waist and he is knocked off his feet.\n4.5 to 6.5 seconds: it rolls and drags him under in a burst of churning dark water and spray. His pistol drops.\n6.5 to 8 seconds: only churned, rippling water remains where he stood. The camera keeps following that spot the way it does in the video.\n\nThe alligator is the game's own alligator, as in the reference images: dark olive-grey armoured hide with rows of ridges along its back and tail, a broad rounded snout, about four metres long, at real size next to the man. Take from the reference images only the alligator's shape, hide and size; ignore the people, the light, the brown water and the interface in them. There is only one alligator. Nobody else appears.\n\nEverything else stays exactly as it is in the video, frame for frame: the camera movement with every bob and small correction, the night light, the mangroves, reeds and water, the red low-health vignette, and the on-screen game interface (red health bar and teal stamina bar top left; red compass strip at the top with S, W and N and a round marker at its centre; three white wanted stars top right with three faint ones beside them, three small red icons under them, \"12 0\" ammo and a pistol icon; pink rounded minimap bottom left; a small aiming cross at the centre). The HUD stays fixed on the screen and keeps its exact shape and text. Before he is taken the man is the same man as in the video: dark grey t-shirt, dark trousers, short hair.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no music. Keep the original game sound, with a heavy splash and thrashing water when it strikes.",
     "promptFile": "prompts/S2_gator_edit_v1.txt"
    }
   ]
  }
 ]
};
