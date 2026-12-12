window.ALT_SHOTS = {
 "updated": "2026-12-11",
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
  },
  {
   "id": "S3",
   "comment": null,
   "origin": "Request, 2026-12-05",
   "cite": "Request in chat, 2026-12-05, with a screenshot to use as the start frame",
   "title": "Alex presses R2 in slow motion",
   "note": "\"use this screenshot as a start frame and I want you toa make him press the shoot botton \"R2\" in a dramatic slow motion way\"",
   "timeline": "Not in the V1 cut: the screenshot matches none of the cut's frames (checked every 2 s), and no review note mentions the trigger. Where it goes is the editor's call.",
   "plan": "From the screenshot as the start frame: his right index finger squeezes the R2 trigger in high-frame-rate slow motion while the camera pushes in slowly, and the controller kicks once as the trigger bottoms out. One take on each of Kling 4.0, MAGI-2 and Seedance 2.5, the same prompt, 5 s.",
   "flags": [
    "The screenshot had a black band over its bottom third. The start frame is the picture cropped to its image area and resized to 1920x1080; nothing was redrawn.",
    "The R2 trigger sits on the controller's edge that faces the camera, at the very bottom of the frame, so the prompt asks the camera to drift down a little to show the finger on it."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S3_micremovedupscaledto4k_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Mic removed, upscaled to 4K",
     "status": "pick",
     "file": "clips/S3_micremovedupscaledto4k_magi2_1_1080p.mp4",
     "poster": "posters/S3_micremovedupscaledto4k_magi2_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 3260873,
     "route": "The MAGI-2 take 1 clip, edited by Kling 4.0 (Edit video, 5 s at 24 fps, this prompt) to take the microphone out, then upscaled to 3840x2160 by FLUX.3 Upscale (Precise). Played frame for frame at 29.97 (121 frames, 4.0 s): no repeated frames. This page plays a 1080p copy; the 4K master is S3_r2_AIinsert_nomic_4K_121f.mp4 in the AIShots final/r5 folder.",
     "review": "The chosen take, MAGI-2 take 1, with the microphone taken out and the picture upscaled. The boom arm, the pink-lit device at the top and the cable hanging in front of him are gone in every frame, and the rest holds: same framing and slow push-in, the hands, gold bracelets and shirt, and his right hand closing on R2 at about 2.2 s (checked frame by frame against the MAGI-2 take). The edit also came back sharper than MAGI-2's own picture. Weak point: where the cable hung, a faint thin dark line still runs down the shirt in places, easy to read as a seam. The 4K upscale is cleaner, not more detailed: Precise keeps the picture as it is. Sound: MAGI-2's dramatic music, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "55.28 credits on top of the MAGI-2 take: 22.5 for the Kling 4.0 edit (5 s) and 32.78 for the 4K upscale",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S3_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, cropped to its image area (it had a black band below) and resized to 1920x1080. Nothing redrawn."
      }
     ],
     "prompt": "Edit this video with one change only: remove the microphone. That means three things, gone from every frame: the black microphone boom arm that comes in from the top left, the small black device with the pink light ring at the top of the frame, and the black cable that hangs down from it in front of him. Where they were, show what is behind them, continuing naturally: his short-sleeved shirt with the bright blue and navy palm-leaf print, his forearm and hand, and the white seat of his chair.\n\nChange nothing else. His hands and fingers, the white game controller and its black thumbsticks and triggers, the gold bracelets on his left wrist, the shirt, the grass and chair behind him, the light, the camera's slow push-in and drift down, the timing, and the moment his right hand closes tight around the trigger at the bottom left all stay exactly as they are in the video, frame for frame. Keep the slow motion. No new objects, no text, no colour change.",
     "promptFile": "prompts/S3_r2_nomic_edit_v1.txt"
    },
    {
     "key": "S3_slowmotionr2press_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Slow-motion R2 press",
     "status": "alt",
     "file": "clips/S3_slowmotionr2press_kling40_1_1080p.mp4",
     "poster": "posters/S3_slowmotionr2press_kling40_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 4258350,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps, played frame for frame at 29.97 (121 frames, 4.0 s): no repeated frames, so the slow motion runs 25 percent faster than generated",
     "review": "The sharpest and most real-looking: the controller gets its true buttons and texture, the shirt and gold bracelets hold, and the slow push-in down toward the trigger is smooth. Weak point: the finger never visibly presses R2. His right hand stays wrapped round the grip, and the only clear movement is his right thumb lifting off the stick at about 3 s. Sound: no speech, but the transcript tags a vocal sound. AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S3_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, cropped to its image area (it had a black band below) and resized to 1920x1080. Nothing redrawn."
      }
     ],
     "prompt": "A young man sitting in a white chair squeezes the right trigger (R2) of his white game controller in dramatic slow motion: five seconds of real footage from the front-facing camera of a gaming streamer's setup, filmed at a very high frame rate and played back slowed down. The shot continues exactly from the start frame. One continuous shot, no cut.\n\nSUBJECTS (must be preserved exactly as in the start frame). Only his hands, forearms and the front of his shirt are in frame: a short-sleeved shirt with a bright blue and navy palm-leaf print, a thin gold bracelet on his left wrist (on the right of the picture). Both hands hold a white game controller with two black thumbsticks in his lap, his thumbs resting on the thumbsticks. His right hand is on the left of the picture. His face never comes into frame. The controller keeps its exact shape and its white and black colours; no buttons, lights or logos are added to it.\n\nSETTING (must be preserved). A black microphone boom arm comes in from the top left, with a small black device lit by a pink light ring at the top of the frame and its black cable hanging straight down in front of him. Behind his hands: the white seat of his chair and bright green artificial grass. Nothing appears or disappears and nobody else enters the frame.\n\nTHE TRIGGER. The controller's top edge, where the triggers are, faces the camera and lies along the bottom of the picture. R2 is the black-edged trigger at the bottom left of the controller in the picture, under the index finger of his right hand (the hand on the left of the picture). It is pressed by that one finger. Nothing else is pressed.\n\nACTION WITH TIMING.\n0 to 1 second: everything is still, held in slow motion; his right index finger lifts a little off the trigger, ready.\n1 to 3 seconds: his right index finger presses the R2 trigger slowly and hard, all the way down. The trigger visibly travels down under the finger; the knuckles of his right hand tighten and the tendons show.\n3 to 4 seconds: the trigger reaches the bottom; the whole controller gives one small jolt in his hands, like the kick of a gunshot in the game.\n4 to 5 seconds: he holds the trigger down; his hands settle and stay still.\nHis thumbs stay on the thumbsticks and his left hand stays where it is for the whole shot.\n\nCAMERA. The same camera as the start frame, in front of him and slightly above his hands. It pushes in very slowly and smoothly toward his right hand and the trigger, drifting down a little so that his right index finger on the R2 trigger is fully in view at the bottom left, about fifteen percent closer by the end. No cuts, no orbit, no shake, no tilt away from the hands.\n\nLOOK. Real camera footage, not animation and not a video game: true high-frame-rate slow motion at about a quarter of real speed, every movement smooth and heavy. The light stays as in the start frame: bright, even indoor light. The hands and the controller stay sharp; only the grass and chair behind them may soften. No text, no captions, no graphics, no lens flare, no colour change.\n\nAUDIO. A deep, slowed-down click of the trigger and a low rumble when it reaches the bottom. No music. Nobody speaks.",
     "promptFile": "prompts/S3_r2_v1.txt"
    },
    {
     "key": "S3_slowmotionr2press_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Slow-motion R2 press",
     "status": "alt",
     "file": "clips/S3_slowmotionr2press_magi2_1_1080p.mp4",
     "poster": "posters/S3_slowmotionr2press_magi2_1_1080p.jpg",
     "seconds": 4.3,
     "res": "1920x1080",
     "bytes": 4455400,
     "route": "MAGI-2 from the start frame alone, 5.2 s at 25 fps, played frame for frame at 29.97 (130 frames, 4.3 s): no repeated frames, so the slow motion runs 20 percent faster than generated",
     "review": "The only take where the press reads. The camera pushes in and drifts down as asked, bringing the trigger into view at the bottom left, and at about 2.3 s his right hand closes tight around the R2 trigger, knuckles tightening, and holds it to the end. Weak points: the softest picture of the three (it looks upscaled); the press is a whole-hand clench rather than one finger, and the trigger is small in the corner; no visible kick of the controller. Its own sound, no speech (checked by transcript). AI-generated insert, not real footage. Picked on 2026-12-05; the version to use is the one with the microphone removed and upscaled to 4K, in its own group on this shot.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S3_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, cropped to its image area (it had a black band below) and resized to 1920x1080. Nothing redrawn."
      }
     ],
     "prompt": "A young man sitting in a white chair squeezes the right trigger (R2) of his white game controller in dramatic slow motion: five seconds of real footage from the front-facing camera of a gaming streamer's setup, filmed at a very high frame rate and played back slowed down. The shot continues exactly from the start frame. One continuous shot, no cut.\n\nSUBJECTS (must be preserved exactly as in the start frame). Only his hands, forearms and the front of his shirt are in frame: a short-sleeved shirt with a bright blue and navy palm-leaf print, a thin gold bracelet on his left wrist (on the right of the picture). Both hands hold a white game controller with two black thumbsticks in his lap, his thumbs resting on the thumbsticks. His right hand is on the left of the picture. His face never comes into frame. The controller keeps its exact shape and its white and black colours; no buttons, lights or logos are added to it.\n\nSETTING (must be preserved). A black microphone boom arm comes in from the top left, with a small black device lit by a pink light ring at the top of the frame and its black cable hanging straight down in front of him. Behind his hands: the white seat of his chair and bright green artificial grass. Nothing appears or disappears and nobody else enters the frame.\n\nTHE TRIGGER. The controller's top edge, where the triggers are, faces the camera and lies along the bottom of the picture. R2 is the black-edged trigger at the bottom left of the controller in the picture, under the index finger of his right hand (the hand on the left of the picture). It is pressed by that one finger. Nothing else is pressed.\n\nACTION WITH TIMING.\n0 to 1 second: everything is still, held in slow motion; his right index finger lifts a little off the trigger, ready.\n1 to 3 seconds: his right index finger presses the R2 trigger slowly and hard, all the way down. The trigger visibly travels down under the finger; the knuckles of his right hand tighten and the tendons show.\n3 to 4 seconds: the trigger reaches the bottom; the whole controller gives one small jolt in his hands, like the kick of a gunshot in the game.\n4 to 5 seconds: he holds the trigger down; his hands settle and stay still.\nHis thumbs stay on the thumbsticks and his left hand stays where it is for the whole shot.\n\nCAMERA. The same camera as the start frame, in front of him and slightly above his hands. It pushes in very slowly and smoothly toward his right hand and the trigger, drifting down a little so that his right index finger on the R2 trigger is fully in view at the bottom left, about fifteen percent closer by the end. No cuts, no orbit, no shake, no tilt away from the hands.\n\nLOOK. Real camera footage, not animation and not a video game: true high-frame-rate slow motion at about a quarter of real speed, every movement smooth and heavy. The light stays as in the start frame: bright, even indoor light. The hands and the controller stay sharp; only the grass and chair behind them may soften. No text, no captions, no graphics, no lens flare, no colour change.\n\nAUDIO. A deep, slowed-down click of the trigger and a low rumble when it reaches the bottom. No music. Nobody speaks.",
     "promptFile": "prompts/S3_r2_v1.txt"
    },
    {
     "key": "S3_slowmotionr2press_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Slow-motion R2 press",
     "status": "alt",
     "file": "clips/S3_slowmotionr2press_seedance25_1_1080p.mp4",
     "poster": "posters/S3_slowmotionr2press_seedance25_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 4573268,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, scaled to 1080 and played frame for frame at 29.97 (121 frames, 4.0 s): no repeated frames, so the slow motion runs 25 percent faster than generated",
     "review": "Close to Kling's framing and push-in. His right index finger, wrapped round the trigger, tightens slightly at about 2 to 2.2 s: a small press that is easy to miss. Weak points: made at 720p, softer than Kling; the gold bracelets turn into a yellow wristband with printing on it; no kick of the controller. Its own sound, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "35 credits (5 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S3_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, cropped to its image area (it had a black band below) and resized to 1920x1080. Nothing redrawn."
      }
     ],
     "prompt": "A young man sitting in a white chair squeezes the right trigger (R2) of his white game controller in dramatic slow motion: five seconds of real footage from the front-facing camera of a gaming streamer's setup, filmed at a very high frame rate and played back slowed down. The shot continues exactly from the start frame. One continuous shot, no cut.\n\nSUBJECTS (must be preserved exactly as in the start frame). Only his hands, forearms and the front of his shirt are in frame: a short-sleeved shirt with a bright blue and navy palm-leaf print, a thin gold bracelet on his left wrist (on the right of the picture). Both hands hold a white game controller with two black thumbsticks in his lap, his thumbs resting on the thumbsticks. His right hand is on the left of the picture. His face never comes into frame. The controller keeps its exact shape and its white and black colours; no buttons, lights or logos are added to it.\n\nSETTING (must be preserved). A black microphone boom arm comes in from the top left, with a small black device lit by a pink light ring at the top of the frame and its black cable hanging straight down in front of him. Behind his hands: the white seat of his chair and bright green artificial grass. Nothing appears or disappears and nobody else enters the frame.\n\nTHE TRIGGER. The controller's top edge, where the triggers are, faces the camera and lies along the bottom of the picture. R2 is the black-edged trigger at the bottom left of the controller in the picture, under the index finger of his right hand (the hand on the left of the picture). It is pressed by that one finger. Nothing else is pressed.\n\nACTION WITH TIMING.\n0 to 1 second: everything is still, held in slow motion; his right index finger lifts a little off the trigger, ready.\n1 to 3 seconds: his right index finger presses the R2 trigger slowly and hard, all the way down. The trigger visibly travels down under the finger; the knuckles of his right hand tighten and the tendons show.\n3 to 4 seconds: the trigger reaches the bottom; the whole controller gives one small jolt in his hands, like the kick of a gunshot in the game.\n4 to 5 seconds: he holds the trigger down; his hands settle and stay still.\nHis thumbs stay on the thumbsticks and his left hand stays where it is for the whole shot.\n\nCAMERA. The same camera as the start frame, in front of him and slightly above his hands. It pushes in very slowly and smoothly toward his right hand and the trigger, drifting down a little so that his right index finger on the R2 trigger is fully in view at the bottom left, about fifteen percent closer by the end. No cuts, no orbit, no shake, no tilt away from the hands.\n\nLOOK. Real camera footage, not animation and not a video game: true high-frame-rate slow motion at about a quarter of real speed, every movement smooth and heavy. The light stays as in the start frame: bright, even indoor light. The hands and the controller stay sharp; only the grass and chair behind them may soften. No text, no captions, no graphics, no lens flare, no colour change.\n\nAUDIO. A deep, slowed-down click of the trigger and a low rumble when it reaches the bottom. No music. Nobody speaks.",
     "promptFile": "prompts/S3_r2_v1.txt"
    }
   ]
  },
  {
   "id": "S4",
   "comment": null,
   "origin": "Request, 2026-12-05",
   "cite": "Request in chat, 2026-12-05, with two screenshots as references",
   "title": "The helicopter is blown up in slow motion",
   "note": "\"use these screenshots and use them as refrence to make a slow motion helicopter getting blown up, the scene needs to look like GTA 6 graphics and at night time I also attached a screen shot use it as refrence for the environment.\"",
   "timeline": "Not in the V1 cut as far as the 2 s scan shows: the environment screenshot matches none of the cut's frames. Where it goes is the editor's call.",
   "plan": "A start frame made from the two screenshots: the same night sky, lit smoke cloud, orange street lamp and treetops, the helicopter closer with its searchlight on, no people and no HUD. From it, one take on each of Kling 4.0, MAGI-2 and Seedance 2.5 with the same prompt, 5 s: a rocket rises from the lower left and hits it, a slow-motion fireball, parts and the rotor fly off, and the burning wreck starts to fall.",
   "flags": [
    "The screenshots themselves are not on this page: they are gameplay captures. The start frame was made from them by an image model, and its prompt is shown with it.",
    "One screenshot has a white ring drawn round the top of the helicopter. The prompt aims the rocket there, under the main rotor; the takes hit the nose or the body instead.",
    "No HUD: the start frame was made without it, as a slow-motion replay shot. It can be added in the edit."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S4_rockethitslowmotion_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Rocket hit, slow motion",
     "status": "pick",
     "file": "clips/S4_rockethitslowmotion_kling40_1_1080p.mp4",
     "poster": "posters/S4_rockethitslowmotion_kling40_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 6616667,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps, played frame for frame at 29.97 (121 frames, 4.0 s): no repeated frames, so the slow motion runs 25 percent faster than generated",
     "review": "The only take where the helicopter is destroyed. A rocket rises from the lower left at about 0.3 s and hits at 0.6 s, a white flash fills the sky at 0.8 s, then a fireball swells and turns to black smoke while burning panels and pieces of the rotor fly outward in slow motion, and from about 3.2 s the burning wreck falls nose down out of the bottom of the frame. Keeps the start frame's game look, stars, smoke cloud and street lamp throughout. Weak points: the rocket hits the nose, not the top under the rotor; its smoke trail carries on past the helicopter toward the top right; the searchlight stays on until the fall. Its own sound: explosion and rumble, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S4_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the two supplied screenshots (they stay off this page): the night scene of one, the helicopter of the other brought closer, the man and the HUD taken out.",
       "platePrompt": "Make a new 16:9 frame from the first image, a night-time gameplay frame from a photorealistic modern open-world action video game, rendered in that same real-time game engine look. Keep its world exactly: the deep blue night sky full of small stars, the big cloud of smoke on the right lit bright white from behind, the orange sodium street lamp at the lower right with its star-shaped lens flare and its tall pole, the dark treetops along the bottom edge, the colours and the light.\n\nWHAT EACH IMAGE IS FOR: Image 1 is the scene and its look. Image 2 shows the same police helicopter closer: take from it only the helicopter's shape, dark body, green tail boom, red and white lights and the white searchlight under its nose. Ignore the white ring drawn on image 2.\n\nTHE CHANGES:\n1. The camera is on the ground looking up at the helicopter, closer than in image 1: the helicopter is in the upper middle of the frame, a little left of centre, about a third of the frame wide, seen from below and slightly from the side, hovering, its main rotor a soft blur.\n2. Its searchlight is on: a bright white beam goes from under its nose down toward the lower left of the frame, with a faint haze in the beam.\n3. The smoke cloud and the street lamp stay on the right side, lower than the helicopter, so the helicopter is against dark starry sky.\n4. Remove the man in the lower left corner and the wooden post beside him. No people in the frame.\n5. No on-screen interface at all: no compass, no stars or icons at the top, no numbers, no weapon icon, no text. Nothing in the frame but the scene.\n\nIt must look like a frame from the game, not live action and not a drawing: the same sharp real-time rendering, night colours and slight bloom as image 1.",
       "platePromptFile": "prompts/S4_heli_start_plate_v1.txt"
      }
     ],
     "prompt": "A helicopter is blown up in the night sky, in dramatic slow motion. Gameplay from a photorealistic modern open-world action video game at night, the same real-time game engine look as the start frame: sharp rendering, deep blue starry sky, slight bloom on lights. No people, no on-screen interface, no text.\n\nSetting, as in the start frame: the camera is on the ground looking up. A dark green helicopter hovers in the upper middle of the frame with red and white lights and a bright white searchlight beam slanting from its nose down to the lower left. A big smoke cloud lit white from behind and an orange street lamp with a star-shaped flare are on the right; dark treetops along the bottom.\n\nEverything moves in slow motion, about a quarter of real speed.\n\nTiming:\n- 0 to 1 s: the helicopter hovers, its rotor turning slowly, the searchlight beam steady.\n- At about 1 s: a rocket with a bright flame and a thin grey smoke trail rises fast from the lower left corner and strikes the top of the helicopter's body, just under the main rotor, where the white light is.\n- 1 to 2 s: a blinding white and yellow flash at the impact, then a huge ball of orange fire and black smoke swells slowly out of the body in every direction, lighting the smoke cloud and the treetops orange.\n- 2 to 4 s: in slow motion, burning panels, glass and bright sparks fly outward and tumble; the main rotor blades snap off and spin away; the tail boom breaks; the searchlight beam flickers and goes out.\n- 4 to 5 s: the burning wreck tips nose down and begins to fall, trailing fire and thick black smoke, still slow; embers drift across the frame.\n\nCamera: steady, a very slow push in toward the explosion, the helicopter kept in frame the whole time.\n\nSound: a deep slowed-down boom with a long low rumble, metal tearing, debris whistling, the rotor winding down. No speech, no music.",
     "promptFile": "prompts/S4_heli_blowup_v1.txt"
    },
    {
     "key": "S4_rockethitslowmotion_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Rocket hit, slow motion",
     "status": "alt",
     "file": "clips/S4_rockethitslowmotion_magi2_1_1080p.mp4",
     "poster": "posters/S4_rockethitslowmotion_magi2_1_1080p.jpg",
     "seconds": 4.3,
     "res": "1920x1080",
     "bytes": 6980350,
     "route": "MAGI-2 from the start frame alone, 5.2 s at 25 fps, played frame for frame at 29.97 (130 frames, 4.3 s): no repeated frames, so the slow motion runs 20 percent faster than generated",
     "review": "A big, bright fireball after a flash at about 0.9 s, and by the end the cabin tumbles down at the lower left under a column of fire and smoke. Weak points: the helicopter turns mostly white and comes out of the fireball whole, so the blast reads as beside it rather than through it until the rotor flies off at about 3 s; the treetops glow bright gold, like autumn leaves. Its own sound, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S4_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the two supplied screenshots (they stay off this page): the night scene of one, the helicopter of the other brought closer, the man and the HUD taken out.",
       "platePrompt": "Make a new 16:9 frame from the first image, a night-time gameplay frame from a photorealistic modern open-world action video game, rendered in that same real-time game engine look. Keep its world exactly: the deep blue night sky full of small stars, the big cloud of smoke on the right lit bright white from behind, the orange sodium street lamp at the lower right with its star-shaped lens flare and its tall pole, the dark treetops along the bottom edge, the colours and the light.\n\nWHAT EACH IMAGE IS FOR: Image 1 is the scene and its look. Image 2 shows the same police helicopter closer: take from it only the helicopter's shape, dark body, green tail boom, red and white lights and the white searchlight under its nose. Ignore the white ring drawn on image 2.\n\nTHE CHANGES:\n1. The camera is on the ground looking up at the helicopter, closer than in image 1: the helicopter is in the upper middle of the frame, a little left of centre, about a third of the frame wide, seen from below and slightly from the side, hovering, its main rotor a soft blur.\n2. Its searchlight is on: a bright white beam goes from under its nose down toward the lower left of the frame, with a faint haze in the beam.\n3. The smoke cloud and the street lamp stay on the right side, lower than the helicopter, so the helicopter is against dark starry sky.\n4. Remove the man in the lower left corner and the wooden post beside him. No people in the frame.\n5. No on-screen interface at all: no compass, no stars or icons at the top, no numbers, no weapon icon, no text. Nothing in the frame but the scene.\n\nIt must look like a frame from the game, not live action and not a drawing: the same sharp real-time rendering, night colours and slight bloom as image 1.",
       "platePromptFile": "prompts/S4_heli_start_plate_v1.txt"
      }
     ],
     "prompt": "A helicopter is blown up in the night sky, in dramatic slow motion. Gameplay from a photorealistic modern open-world action video game at night, the same real-time game engine look as the start frame: sharp rendering, deep blue starry sky, slight bloom on lights. No people, no on-screen interface, no text.\n\nSetting, as in the start frame: the camera is on the ground looking up. A dark green helicopter hovers in the upper middle of the frame with red and white lights and a bright white searchlight beam slanting from its nose down to the lower left. A big smoke cloud lit white from behind and an orange street lamp with a star-shaped flare are on the right; dark treetops along the bottom.\n\nEverything moves in slow motion, about a quarter of real speed.\n\nTiming:\n- 0 to 1 s: the helicopter hovers, its rotor turning slowly, the searchlight beam steady.\n- At about 1 s: a rocket with a bright flame and a thin grey smoke trail rises fast from the lower left corner and strikes the top of the helicopter's body, just under the main rotor, where the white light is.\n- 1 to 2 s: a blinding white and yellow flash at the impact, then a huge ball of orange fire and black smoke swells slowly out of the body in every direction, lighting the smoke cloud and the treetops orange.\n- 2 to 4 s: in slow motion, burning panels, glass and bright sparks fly outward and tumble; the main rotor blades snap off and spin away; the tail boom breaks; the searchlight beam flickers and goes out.\n- 4 to 5 s: the burning wreck tips nose down and begins to fall, trailing fire and thick black smoke, still slow; embers drift across the frame.\n\nCamera: steady, a very slow push in toward the explosion, the helicopter kept in frame the whole time.\n\nSound: a deep slowed-down boom with a long low rumble, metal tearing, debris whistling, the rotor winding down. No speech, no music.",
     "promptFile": "prompts/S4_heli_blowup_v1.txt"
    },
    {
     "key": "S4_rockethitslowmotion_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Rocket hit, slow motion",
     "status": "alt",
     "file": "clips/S4_rockethitslowmotion_seedance25_1_1080p.mp4",
     "poster": "posters/S4_rockethitslowmotion_seedance25_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 6383918,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, scaled to 1080 and played frame for frame at 29.97 (121 frames, 4.0 s): no repeated frames, so the slow motion runs 25 percent faster than generated",
     "review": "The rocket and its thick smoke trail read best: it climbs from the lower left and the hit at about 0.9 s is a round yellow fireball. Weak points: the helicopter survives. It stays whole with a small fire on its roof and keeps hovering, searchlight on, while panels fly off around it; no fall. A green haze round the first flash; made at 720p, softer than the others. Its own sound: explosions, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "35 credits (5 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S4_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the two supplied screenshots (they stay off this page): the night scene of one, the helicopter of the other brought closer, the man and the HUD taken out.",
       "platePrompt": "Make a new 16:9 frame from the first image, a night-time gameplay frame from a photorealistic modern open-world action video game, rendered in that same real-time game engine look. Keep its world exactly: the deep blue night sky full of small stars, the big cloud of smoke on the right lit bright white from behind, the orange sodium street lamp at the lower right with its star-shaped lens flare and its tall pole, the dark treetops along the bottom edge, the colours and the light.\n\nWHAT EACH IMAGE IS FOR: Image 1 is the scene and its look. Image 2 shows the same police helicopter closer: take from it only the helicopter's shape, dark body, green tail boom, red and white lights and the white searchlight under its nose. Ignore the white ring drawn on image 2.\n\nTHE CHANGES:\n1. The camera is on the ground looking up at the helicopter, closer than in image 1: the helicopter is in the upper middle of the frame, a little left of centre, about a third of the frame wide, seen from below and slightly from the side, hovering, its main rotor a soft blur.\n2. Its searchlight is on: a bright white beam goes from under its nose down toward the lower left of the frame, with a faint haze in the beam.\n3. The smoke cloud and the street lamp stay on the right side, lower than the helicopter, so the helicopter is against dark starry sky.\n4. Remove the man in the lower left corner and the wooden post beside him. No people in the frame.\n5. No on-screen interface at all: no compass, no stars or icons at the top, no numbers, no weapon icon, no text. Nothing in the frame but the scene.\n\nIt must look like a frame from the game, not live action and not a drawing: the same sharp real-time rendering, night colours and slight bloom as image 1.",
       "platePromptFile": "prompts/S4_heli_start_plate_v1.txt"
      }
     ],
     "prompt": "A helicopter is blown up in the night sky, in dramatic slow motion. Gameplay from a photorealistic modern open-world action video game at night, the same real-time game engine look as the start frame: sharp rendering, deep blue starry sky, slight bloom on lights. No people, no on-screen interface, no text.\n\nSetting, as in the start frame: the camera is on the ground looking up. A dark green helicopter hovers in the upper middle of the frame with red and white lights and a bright white searchlight beam slanting from its nose down to the lower left. A big smoke cloud lit white from behind and an orange street lamp with a star-shaped flare are on the right; dark treetops along the bottom.\n\nEverything moves in slow motion, about a quarter of real speed.\n\nTiming:\n- 0 to 1 s: the helicopter hovers, its rotor turning slowly, the searchlight beam steady.\n- At about 1 s: a rocket with a bright flame and a thin grey smoke trail rises fast from the lower left corner and strikes the top of the helicopter's body, just under the main rotor, where the white light is.\n- 1 to 2 s: a blinding white and yellow flash at the impact, then a huge ball of orange fire and black smoke swells slowly out of the body in every direction, lighting the smoke cloud and the treetops orange.\n- 2 to 4 s: in slow motion, burning panels, glass and bright sparks fly outward and tumble; the main rotor blades snap off and spin away; the tail boom breaks; the searchlight beam flickers and goes out.\n- 4 to 5 s: the burning wreck tips nose down and begins to fall, trailing fire and thick black smoke, still slow; embers drift across the frame.\n\nCamera: steady, a very slow push in toward the explosion, the helicopter kept in frame the whole time.\n\nSound: a deep slowed-down boom with a long low rumble, metal tearing, debris whistling, the rotor winding down. No speech, no music.",
     "promptFile": "prompts/S4_heli_blowup_v1.txt"
    }
   ]
  },
  {
   "id": "S5",
   "comment": null,
   "origin": "Request, 2026-12-08",
   "cite": "Request in chat, 2026-12-08, with a gameplay frame as the reference",
   "title": "Inside the helicopter: a quiet moment, then the tank's hit",
   "note": "\"use this frame as reference I want you to make me a cinematic video game shot of the crew pit inside the helicopter and it get's blown up at the end, so like a moment of silence before the chaos \"explosion\". match the lighting, the position of the heli and the tank, the sun, the shadows. the sky. I want the female crew member to be hold the microphone in her hand.\"",
   "timeline": "Not in the V1 cut as far as the 2 s scan shows: the reference frame matches none of the cut's frames. Where it goes is the editor's call.",
   "plan": "A start frame made from the reference: the helicopter's cockpit seen from between the two front seats, a woman crew member in the left seat holding a handheld radio microphone at her lips, the pilot on the right, and through the windscreen the same runway, tank 72, hangars, sky and midday sun. From it, one take on each of Kling 4.0, MAGI-2 and Seedance 2.5 with the same prompt, 8 s: five seconds of quiet, the tank fires, the shell hits and the cockpit is blown apart.",
   "flags": [
    "\"Crew pit\" is read as the cockpit, with two crew in the front seats.",
    "The reference frame is not on this page: it is a gameplay capture. The start frame was made from it by an image model, and its prompt is shown with it.",
    "Real speed, not slow motion: none was asked for. No HUD: a cutscene shot."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S5_quietthenthehit_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Quiet, then the hit",
     "status": "pick",
     "file": "clips/S5_quietthenthehit_magi2_1_1080p.mp4",
     "poster": "posters/S5_quietthenthehit_magi2_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 12552706,
     "route": "MAGI-2 from the start frame alone, 8.1 s at 25 fps, conformed to 29.97 at real speed (240 frames, 8.0 s)",
     "review": "Holds the brief best. Five seconds of real stillness: she keeps the microphone at her lips and breathes, the pilot's hands stay on the controls, and the helicopter stays where the start frame put it, with the tank smoking on the runway and the hangars on the right. At about 5 s a flash on the runway, at 5.3 s the windscreen glows white and cracks, then it shatters and fire and black smoke roll in, the crew lit orange, until the frame whites out at 7.5 s. Weak points: the tank is small and far, so the shot that hits them reads as a flash rather than a gun firing; the turret never visibly turns. Its own sound: breathing, then the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "20 credits (8 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S5_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the supplied gameplay frame (it stays off this page): the cockpit and its crew are new; the runway, tank 72, hangars, trucks, sky and sun outside follow the frame.",
       "platePrompt": "Make a new 16:9 frame: a cinematic shot from inside the cockpit of the dark military helicopter in image 1, in the same photorealistic modern open-world action video game, rendered in its real-time game engine like an in-game cutscene. Not live action, not a drawing.\n\nCAMERA: inside the cockpit, behind and between the two front seats, at head height, looking forward and down through the big curved windscreen and the lower chin windows.\n\nCREW: two crew in olive-green flight suits, dark helmets with the visors up, and headsets.\n1. Left seat: a woman, seen from behind and from her right side, her face in profile. She holds a black handheld radio microphone on a coiled black cord in her right hand, raised close to her mouth, about to speak. Calm, focused, still.\n2. Right seat: the pilot, seen from behind, both hands on the controls.\n\nCOCKPIT: dark grey instrument panels with a few glowing screens and switches, worn metal and fabric, the frame of the windscreen around the view. Bright daylight comes in through the glass and lights their helmets and shoulders.\n\nOUTSIDE, matching image 1: the helicopter hovers above the same wide pale concrete runway with yellow lines, on the same clear sunny day. Below and ahead, a little left of centre, on the runway: the same desert-tan battle tank with \"72\" painted on its turret, grey smoke rising from it, its long gun turned up toward the helicopter. Along the runway on the other side: the same long beige hangars and white pickup trucks, small at this height. Flat land to the horizon.\n\nLIGHT, matching image 1: the same bright blue sky with thin wispy white clouds, the same high sun and warm midday light, the same short hard shadows on the runway.\n\nNo on-screen interface, no compass, no stars, no minimap, no text except the 72 on the tank.",
       "platePromptFile": "prompts/S5_cockpit_start_plate_v1.txt"
      }
     ],
     "prompt": "A cinematic in-game cutscene shot from a photorealistic modern open-world action video game, the same real-time game engine look as the start frame: inside a military helicopter's cockpit on a bright sunny day, a moment of quiet before it is hit and blown apart. No on-screen interface, no text.\n\nAs in the start frame: the camera is behind and between the two front seats. In the left seat a woman in an olive flight suit and dark helmet holds a black handheld radio microphone on a coiled cord close to her mouth. The pilot in the right seat holds the controls. Through the windscreen: a wide concrete runway with yellow lines, a desert-tan tank with \"72\" on its turret and grey smoke rising from it, beige hangars and white pickup trucks on the right, blue sky with thin clouds, high midday sun.\n\nTiming:\n- 0 to 5 s: stillness. The helicopter hovers, swaying very gently. Sunlight and the soft shadow of the turning rotor sweep slowly across the cockpit. The woman holds the microphone near her lips, takes a breath and waits; she does not speak. The pilot's hands stay steady. Below, the tank's turret turns slowly and its long gun lifts until it points straight at the helicopter.\n- At about 5 s: a bright muzzle flash and a burst of smoke at the end of the tank's gun.\n- 5.5 to 8 s: the shell hits the front of the helicopter. A blinding white flash fills the windscreen, the glass shatters inward, and a ball of orange fire and black smoke bursts into the cockpit; glass, sparks and debris fly toward the camera, the whole cockpit lurches and tilts, and the frame whites out in fire and smoke.\n\nCamera: a very slow push in between the seats during the quiet, then a violent shake at the impact.\n\nSound: near silence at first, only the muffled steady thump of the rotor, faint radio static and her slow breath; then a huge deep explosion, shattering glass and tearing metal. No speech, no music.",
     "promptFile": "prompts/S5_cockpit_blast_v1.txt"
    },
    {
     "key": "S5_quietthenthehit_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Quiet, then the hit",
     "status": "alt",
     "file": "clips/S5_quietthenthehit_kling40_1_1080p.mp4",
     "poster": "posters/S5_quietthenthehit_kling40_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 13802315,
     "route": "Kling 4.0 from the start frame alone, 8 s at 24 fps, conformed to 29.97 at real speed (240 frames, 8.0 s)",
     "review": "Sharp and calm in the first six seconds, the mic at her lips, but the helicopter slowly turns so the view swings left off the hangars. The tank fires at about 6.5 s and the fireball blooms at the tank, then at 7 s the windscreen bursts in a spray that looks like water and a tank-shaped piece tumbles into the glass: the hit does not read. Its own sound: a sigh, then the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "30 credits (8 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S5_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the supplied gameplay frame (it stays off this page): the cockpit and its crew are new; the runway, tank 72, hangars, trucks, sky and sun outside follow the frame.",
       "platePrompt": "Make a new 16:9 frame: a cinematic shot from inside the cockpit of the dark military helicopter in image 1, in the same photorealistic modern open-world action video game, rendered in its real-time game engine like an in-game cutscene. Not live action, not a drawing.\n\nCAMERA: inside the cockpit, behind and between the two front seats, at head height, looking forward and down through the big curved windscreen and the lower chin windows.\n\nCREW: two crew in olive-green flight suits, dark helmets with the visors up, and headsets.\n1. Left seat: a woman, seen from behind and from her right side, her face in profile. She holds a black handheld radio microphone on a coiled black cord in her right hand, raised close to her mouth, about to speak. Calm, focused, still.\n2. Right seat: the pilot, seen from behind, both hands on the controls.\n\nCOCKPIT: dark grey instrument panels with a few glowing screens and switches, worn metal and fabric, the frame of the windscreen around the view. Bright daylight comes in through the glass and lights their helmets and shoulders.\n\nOUTSIDE, matching image 1: the helicopter hovers above the same wide pale concrete runway with yellow lines, on the same clear sunny day. Below and ahead, a little left of centre, on the runway: the same desert-tan battle tank with \"72\" painted on its turret, grey smoke rising from it, its long gun turned up toward the helicopter. Along the runway on the other side: the same long beige hangars and white pickup trucks, small at this height. Flat land to the horizon.\n\nLIGHT, matching image 1: the same bright blue sky with thin wispy white clouds, the same high sun and warm midday light, the same short hard shadows on the runway.\n\nNo on-screen interface, no compass, no stars, no minimap, no text except the 72 on the tank.",
       "platePromptFile": "prompts/S5_cockpit_start_plate_v1.txt"
      }
     ],
     "prompt": "A cinematic in-game cutscene shot from a photorealistic modern open-world action video game, the same real-time game engine look as the start frame: inside a military helicopter's cockpit on a bright sunny day, a moment of quiet before it is hit and blown apart. No on-screen interface, no text.\n\nAs in the start frame: the camera is behind and between the two front seats. In the left seat a woman in an olive flight suit and dark helmet holds a black handheld radio microphone on a coiled cord close to her mouth. The pilot in the right seat holds the controls. Through the windscreen: a wide concrete runway with yellow lines, a desert-tan tank with \"72\" on its turret and grey smoke rising from it, beige hangars and white pickup trucks on the right, blue sky with thin clouds, high midday sun.\n\nTiming:\n- 0 to 5 s: stillness. The helicopter hovers, swaying very gently. Sunlight and the soft shadow of the turning rotor sweep slowly across the cockpit. The woman holds the microphone near her lips, takes a breath and waits; she does not speak. The pilot's hands stay steady. Below, the tank's turret turns slowly and its long gun lifts until it points straight at the helicopter.\n- At about 5 s: a bright muzzle flash and a burst of smoke at the end of the tank's gun.\n- 5.5 to 8 s: the shell hits the front of the helicopter. A blinding white flash fills the windscreen, the glass shatters inward, and a ball of orange fire and black smoke bursts into the cockpit; glass, sparks and debris fly toward the camera, the whole cockpit lurches and tilts, and the frame whites out in fire and smoke.\n\nCamera: a very slow push in between the seats during the quiet, then a violent shake at the impact.\n\nSound: near silence at first, only the muffled steady thump of the rotor, faint radio static and her slow breath; then a huge deep explosion, shattering glass and tearing metal. No speech, no music.",
     "promptFile": "prompts/S5_cockpit_blast_v1.txt"
    },
    {
     "key": "S5_quietthenthehit_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Quiet, then the hit",
     "status": "alt",
     "file": "clips/S5_quietthenthehit_seedance25_1_1080p.mp4",
     "poster": "posters/S5_quietthenthehit_seedance25_1_1080p.jpg",
     "seconds": 8.0,
     "res": "1920x1080",
     "bytes": 14589311,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, scaled to 1080 and conformed to 29.97 at real speed (240 frames, 8.0 s)",
     "review": "The clearest cause and effect: the helicopter drifts forward down the runway until tank 72 faces it head on with its gun up, the tank fires at about 5.5 s, the glass cracks white, fire pours in and engulfs the cockpit, and it ends dark with embers at 7.5 s. Weak points: the helicopter moves, so the hangars fall behind and the position no longer matches the reference frame; made at 720p, softer than MAGI-2. Its own sound: breathing, then the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "56 credits (8 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S5_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the supplied gameplay frame (it stays off this page): the cockpit and its crew are new; the runway, tank 72, hangars, trucks, sky and sun outside follow the frame.",
       "platePrompt": "Make a new 16:9 frame: a cinematic shot from inside the cockpit of the dark military helicopter in image 1, in the same photorealistic modern open-world action video game, rendered in its real-time game engine like an in-game cutscene. Not live action, not a drawing.\n\nCAMERA: inside the cockpit, behind and between the two front seats, at head height, looking forward and down through the big curved windscreen and the lower chin windows.\n\nCREW: two crew in olive-green flight suits, dark helmets with the visors up, and headsets.\n1. Left seat: a woman, seen from behind and from her right side, her face in profile. She holds a black handheld radio microphone on a coiled black cord in her right hand, raised close to her mouth, about to speak. Calm, focused, still.\n2. Right seat: the pilot, seen from behind, both hands on the controls.\n\nCOCKPIT: dark grey instrument panels with a few glowing screens and switches, worn metal and fabric, the frame of the windscreen around the view. Bright daylight comes in through the glass and lights their helmets and shoulders.\n\nOUTSIDE, matching image 1: the helicopter hovers above the same wide pale concrete runway with yellow lines, on the same clear sunny day. Below and ahead, a little left of centre, on the runway: the same desert-tan battle tank with \"72\" painted on its turret, grey smoke rising from it, its long gun turned up toward the helicopter. Along the runway on the other side: the same long beige hangars and white pickup trucks, small at this height. Flat land to the horizon.\n\nLIGHT, matching image 1: the same bright blue sky with thin wispy white clouds, the same high sun and warm midday light, the same short hard shadows on the runway.\n\nNo on-screen interface, no compass, no stars, no minimap, no text except the 72 on the tank.",
       "platePromptFile": "prompts/S5_cockpit_start_plate_v1.txt"
      }
     ],
     "prompt": "A cinematic in-game cutscene shot from a photorealistic modern open-world action video game, the same real-time game engine look as the start frame: inside a military helicopter's cockpit on a bright sunny day, a moment of quiet before it is hit and blown apart. No on-screen interface, no text.\n\nAs in the start frame: the camera is behind and between the two front seats. In the left seat a woman in an olive flight suit and dark helmet holds a black handheld radio microphone on a coiled cord close to her mouth. The pilot in the right seat holds the controls. Through the windscreen: a wide concrete runway with yellow lines, a desert-tan tank with \"72\" on its turret and grey smoke rising from it, beige hangars and white pickup trucks on the right, blue sky with thin clouds, high midday sun.\n\nTiming:\n- 0 to 5 s: stillness. The helicopter hovers, swaying very gently. Sunlight and the soft shadow of the turning rotor sweep slowly across the cockpit. The woman holds the microphone near her lips, takes a breath and waits; she does not speak. The pilot's hands stay steady. Below, the tank's turret turns slowly and its long gun lifts until it points straight at the helicopter.\n- At about 5 s: a bright muzzle flash and a burst of smoke at the end of the tank's gun.\n- 5.5 to 8 s: the shell hits the front of the helicopter. A blinding white flash fills the windscreen, the glass shatters inward, and a ball of orange fire and black smoke bursts into the cockpit; glass, sparks and debris fly toward the camera, the whole cockpit lurches and tilts, and the frame whites out in fire and smoke.\n\nCamera: a very slow push in between the seats during the quiet, then a violent shake at the impact.\n\nSound: near silence at first, only the muffled steady thump of the rotor, faint radio static and her slow breath; then a huge deep explosion, shattering glass and tearing metal. No speech, no music.",
     "promptFile": "prompts/S5_cockpit_blast_v1.txt"
    }
   ]
  },
  {
   "id": "S6",
   "comment": null,
   "origin": "Request, 2026-12-08",
   "cite": "Request in chat, 2026-12-08, with a gameplay frame as the reference",
   "title": "A new angle on the tank shooting down the helicopter, from the air",
   "note": "\"Specifically, the section where the character is driving through the military base with a tank and shoots down a helicopter. Please keep everything as visually close to the reference image as possible. The video should be in the style of a next gen open world video game like GTA VI. I want a different angle of when the tank shoots down the helicopter. The camera should be up in the air with the helicopter in the foreground and the tank in the ground firing its canon. there is a very subtle camera pan to add movement to the shot. the shot hits the helicopter and it explodes. the shot should be about 4 seconds long.\"",
   "timeline": "In the V1 cut at about 3:58, where the cut shows the same moment from behind the tank. In Alex's run capture the helicopter comes into view at 20:20, is hit at about 20:22 and falls by 20:24.",
   "plan": "A start frame made from the reference: the camera high in the air behind the helicopter, which hovers big in the foreground, with tank 72 far below on the runway aiming its gun up, and the same runway, hangars, pickups, sky and midday sun. From it, one take on each of Kling 4.0, MAGI-2 and Seedance 2.5 with the same prompt, 5 s, cut to 4 s: the tank fires, the shell hits the helicopter, it explodes and falls, with a subtle pan.",
   "flags": [
    "The reference frame is not on this page: it is a gameplay capture. The start frame was made from it, with one more frame of the same moment, by an image model, and its prompt is shown with it.",
    "Made at 5 s and cut to the 4 s asked for; real speed, not slow motion. No HUD: the camera is off the player's view, so it plays as a replay or cutscene angle."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S6_fromtheairthetanksshot_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "From the air: the tank's shot",
     "status": "pick",
     "file": "clips/S6_fromtheairthetanksshot_magi2_1_1080p.mp4",
     "poster": "posters/S6_fromtheairthetanksshot_magi2_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 5870459,
     "route": "MAGI-2 from the start frame alone, 5.2 s at 25 fps, cut from 0.5 s and conformed to 29.97 at real speed (120 frames, 4.0 s)",
     "review": "The clearest cause and effect. The helicopter hovers big in the foreground with tank 72 below; at 0.5 s the tank fires with a bright muzzle blast and a ring of dust on the runway, a glowing shell streaks from its gun up to the helicopter's belly and hits at 1.5 s: a white flash, a huge orange fireball, debris flying, and the burning wreck tips nose down and drops under a tall column of black smoke to the end. Gentle drift as the camera move. Weak points: the shell takes most of a second to climb; the end is the falling wreck, not its landing. Its own sound: the cannon and the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S6_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the supplied gameplay frame and one more frame of the same moment (both stay off this page): the camera moved up behind the helicopter; the tank, runway, hangars, pickups, sky and sun follow the frames. Second try: the first had the helicopter almost at the tank's height.",
       "platePrompt": "Make a new 16:9 frame of the same moment as image 1, seen from a different angle: a cinematic aerial shot in the same photorealistic next-generation open-world action video game, rendered in its real-time game engine. Not live action, not a drawing. Image 2 is the same moment a second earlier and shows the helicopter and the tank more clearly.\n\nCAMERA: high up in the air, about forty metres above the runway, just behind and above the dark military helicopter from the images, looking down past it at the runway at about 40 degrees.\n\nFOREGROUND: the helicopter, big and close, filling the left half of the frame, seen from behind in three-quarter view: dark grey body, its many-bladed main rotor a soft motion blur, tail boom and tail rotor toward the camera. It hovers high above the runway, nose tilted down toward the tank far below it.\n\nFAR BELOW, on the runway, right of centre, small because it is far down on the ground: the same desert-tan battle tank with \"72\" painted on its turret, its long gun raised and aimed straight up at the helicopter, grey smoke rising from its turret, scuffs and dust on its hull. It has not fired yet.\n\nSETTING, matching the images: the same wide pale concrete runway with yellow lines; along its right side the same long beige hangars with dark window bands, a smaller beige building, and white pickup trucks parked in front; flat land and low buildings out to the horizon, which runs across the top fifth of the frame.\n\nLIGHT, matching the images: the same bright blue sky with thin wispy white clouds, the same high sun and warm midday light, the same short hard shadows. The helicopter's shadow falls on the runway near the tank.\n\nNo on-screen interface, no compass, no stars, no minimap, no targeting box, no text except the 72 on the tank. No people visible.",
       "platePromptFile": "prompts/S6_aerial_start_plate_v2.txt"
      }
     ],
     "prompt": "A cinematic aerial shot from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: sharp rendering, bright midday sun, clear blue sky with thin wispy clouds, hard short shadows. A battle tank on the ground shoots down a helicopter. No people visible, no on-screen interface, no text except the 72 on the tank.\n\nAs in the start frame: the camera is high in the air just behind the dark grey military helicopter, which hovers big in the left half of the frame, its main rotor spinning. Far below, right of centre on the pale concrete runway with yellow lines, the desert-tan tank with \"72\" on its turret aims its long gun up at the helicopter, grey smoke rising from it. The beige hangars and white pickup trucks line the right side.\n\nReal speed, not slow motion.\n\nTiming:\n- 0 to 1 s: the helicopter hovers, rotor spinning, a slight sway. The tank's gun is locked on it.\n- At about 1 s: the tank fires its cannon: a bright muzzle flash, a ring of smoke and dust bursts out around the tank on the runway, the tank rocks back on its tracks.\n- 1 to 1.5 s: a glowing shell streaks straight up from the gun toward the helicopter, leaving a thin trail.\n- At about 1.5 s: the shell hits the helicopter's belly. A blinding flash, then a huge ball of orange fire and black smoke bursts out of the body.\n- 1.5 to 5 s: the helicopter is blown apart: rotor blades snap and fly off, burning panels, glass and sparks spray outward, the tail breaks away, and the burning wreck drops toward the runway trailing fire and thick black smoke.\n\nCamera: a very subtle, slow pan to the right with a slight drift, adding gentle movement; it stays high in the air and keeps the helicopter and the tank in frame the whole time.\n\nSound: the helicopter's rotor thumping, the tank cannon's deep boom, then a huge explosion, metal tearing and debris. No speech, no music.",
     "promptFile": "prompts/S6_aerial_shootdown_v1.txt"
    },
    {
     "key": "S6_fromtheairthetanksshot_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "From the air: the tank's shot",
     "status": "alt",
     "file": "clips/S6_fromtheairthetanksshot_kling40_1_1080p.mp4",
     "poster": "posters/S6_fromtheairthetanksshot_kling40_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 5791064,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps, cut from 0.25 s and conformed to 29.97 at real speed (120 frames, 4.0 s)",
     "review": "The most violent break-up: after the hit at 2 s the rotor blades snap off and spin away, the tail breaks, and the burning helicopter spins down out of frame as the camera tilts after it, leaving the smoke trail over the tank. Weak point: the tank fires at 0.25 s but its shell climbs straight up past the helicopter into the sky and drops back onto it, so the hit seems to come from above. Its own sound: the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S6_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the supplied gameplay frame and one more frame of the same moment (both stay off this page): the camera moved up behind the helicopter; the tank, runway, hangars, pickups, sky and sun follow the frames. Second try: the first had the helicopter almost at the tank's height.",
       "platePrompt": "Make a new 16:9 frame of the same moment as image 1, seen from a different angle: a cinematic aerial shot in the same photorealistic next-generation open-world action video game, rendered in its real-time game engine. Not live action, not a drawing. Image 2 is the same moment a second earlier and shows the helicopter and the tank more clearly.\n\nCAMERA: high up in the air, about forty metres above the runway, just behind and above the dark military helicopter from the images, looking down past it at the runway at about 40 degrees.\n\nFOREGROUND: the helicopter, big and close, filling the left half of the frame, seen from behind in three-quarter view: dark grey body, its many-bladed main rotor a soft motion blur, tail boom and tail rotor toward the camera. It hovers high above the runway, nose tilted down toward the tank far below it.\n\nFAR BELOW, on the runway, right of centre, small because it is far down on the ground: the same desert-tan battle tank with \"72\" painted on its turret, its long gun raised and aimed straight up at the helicopter, grey smoke rising from its turret, scuffs and dust on its hull. It has not fired yet.\n\nSETTING, matching the images: the same wide pale concrete runway with yellow lines; along its right side the same long beige hangars with dark window bands, a smaller beige building, and white pickup trucks parked in front; flat land and low buildings out to the horizon, which runs across the top fifth of the frame.\n\nLIGHT, matching the images: the same bright blue sky with thin wispy white clouds, the same high sun and warm midday light, the same short hard shadows. The helicopter's shadow falls on the runway near the tank.\n\nNo on-screen interface, no compass, no stars, no minimap, no targeting box, no text except the 72 on the tank. No people visible.",
       "platePromptFile": "prompts/S6_aerial_start_plate_v2.txt"
      }
     ],
     "prompt": "A cinematic aerial shot from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: sharp rendering, bright midday sun, clear blue sky with thin wispy clouds, hard short shadows. A battle tank on the ground shoots down a helicopter. No people visible, no on-screen interface, no text except the 72 on the tank.\n\nAs in the start frame: the camera is high in the air just behind the dark grey military helicopter, which hovers big in the left half of the frame, its main rotor spinning. Far below, right of centre on the pale concrete runway with yellow lines, the desert-tan tank with \"72\" on its turret aims its long gun up at the helicopter, grey smoke rising from it. The beige hangars and white pickup trucks line the right side.\n\nReal speed, not slow motion.\n\nTiming:\n- 0 to 1 s: the helicopter hovers, rotor spinning, a slight sway. The tank's gun is locked on it.\n- At about 1 s: the tank fires its cannon: a bright muzzle flash, a ring of smoke and dust bursts out around the tank on the runway, the tank rocks back on its tracks.\n- 1 to 1.5 s: a glowing shell streaks straight up from the gun toward the helicopter, leaving a thin trail.\n- At about 1.5 s: the shell hits the helicopter's belly. A blinding flash, then a huge ball of orange fire and black smoke bursts out of the body.\n- 1.5 to 5 s: the helicopter is blown apart: rotor blades snap and fly off, burning panels, glass and sparks spray outward, the tail breaks away, and the burning wreck drops toward the runway trailing fire and thick black smoke.\n\nCamera: a very subtle, slow pan to the right with a slight drift, adding gentle movement; it stays high in the air and keeps the helicopter and the tank in frame the whole time.\n\nSound: the helicopter's rotor thumping, the tank cannon's deep boom, then a huge explosion, metal tearing and debris. No speech, no music.",
     "promptFile": "prompts/S6_aerial_shootdown_v1.txt"
    },
    {
     "key": "S6_fromtheairthetanksshot_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "From the air: the tank's shot",
     "status": "alt",
     "file": "clips/S6_fromtheairthetanksshot_seedance25_1_1080p.mp4",
     "poster": "posters/S6_fromtheairthetanksshot_seedance25_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 6285679,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, cut from 0.75 s, scaled to 1080 and conformed to 29.97 at real speed (120 frames, 4.0 s)",
     "review": "A clean, steady frame with the tank firing a bright flash at 0.25 s, then a fine explosion: a big white-orange fireball at 2.75 s, panels flying, and the wreck falls burning toward the runway. Weak points: nothing visibly travels from the tank to the helicopter; the hit comes 2.5 s after the tank fires, from a streak falling out of the sky; made at 720p, softer than MAGI-2. Its own sound: gunfire and the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "35 credits (5 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S6_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the supplied gameplay frame and one more frame of the same moment (both stay off this page): the camera moved up behind the helicopter; the tank, runway, hangars, pickups, sky and sun follow the frames. Second try: the first had the helicopter almost at the tank's height.",
       "platePrompt": "Make a new 16:9 frame of the same moment as image 1, seen from a different angle: a cinematic aerial shot in the same photorealistic next-generation open-world action video game, rendered in its real-time game engine. Not live action, not a drawing. Image 2 is the same moment a second earlier and shows the helicopter and the tank more clearly.\n\nCAMERA: high up in the air, about forty metres above the runway, just behind and above the dark military helicopter from the images, looking down past it at the runway at about 40 degrees.\n\nFOREGROUND: the helicopter, big and close, filling the left half of the frame, seen from behind in three-quarter view: dark grey body, its many-bladed main rotor a soft motion blur, tail boom and tail rotor toward the camera. It hovers high above the runway, nose tilted down toward the tank far below it.\n\nFAR BELOW, on the runway, right of centre, small because it is far down on the ground: the same desert-tan battle tank with \"72\" painted on its turret, its long gun raised and aimed straight up at the helicopter, grey smoke rising from its turret, scuffs and dust on its hull. It has not fired yet.\n\nSETTING, matching the images: the same wide pale concrete runway with yellow lines; along its right side the same long beige hangars with dark window bands, a smaller beige building, and white pickup trucks parked in front; flat land and low buildings out to the horizon, which runs across the top fifth of the frame.\n\nLIGHT, matching the images: the same bright blue sky with thin wispy white clouds, the same high sun and warm midday light, the same short hard shadows. The helicopter's shadow falls on the runway near the tank.\n\nNo on-screen interface, no compass, no stars, no minimap, no targeting box, no text except the 72 on the tank. No people visible.",
       "platePromptFile": "prompts/S6_aerial_start_plate_v2.txt"
      }
     ],
     "prompt": "A cinematic aerial shot from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: sharp rendering, bright midday sun, clear blue sky with thin wispy clouds, hard short shadows. A battle tank on the ground shoots down a helicopter. No people visible, no on-screen interface, no text except the 72 on the tank.\n\nAs in the start frame: the camera is high in the air just behind the dark grey military helicopter, which hovers big in the left half of the frame, its main rotor spinning. Far below, right of centre on the pale concrete runway with yellow lines, the desert-tan tank with \"72\" on its turret aims its long gun up at the helicopter, grey smoke rising from it. The beige hangars and white pickup trucks line the right side.\n\nReal speed, not slow motion.\n\nTiming:\n- 0 to 1 s: the helicopter hovers, rotor spinning, a slight sway. The tank's gun is locked on it.\n- At about 1 s: the tank fires its cannon: a bright muzzle flash, a ring of smoke and dust bursts out around the tank on the runway, the tank rocks back on its tracks.\n- 1 to 1.5 s: a glowing shell streaks straight up from the gun toward the helicopter, leaving a thin trail.\n- At about 1.5 s: the shell hits the helicopter's belly. A blinding flash, then a huge ball of orange fire and black smoke bursts out of the body.\n- 1.5 to 5 s: the helicopter is blown apart: rotor blades snap and fly off, burning panels, glass and sparks spray outward, the tail breaks away, and the burning wreck drops toward the runway trailing fire and thick black smoke.\n\nCamera: a very subtle, slow pan to the right with a slight drift, adding gentle movement; it stays high in the air and keeps the helicopter and the tank in frame the whole time.\n\nSound: the helicopter's rotor thumping, the tank cannon's deep boom, then a huge explosion, metal tearing and debris. No speech, no music.",
     "promptFile": "prompts/S6_aerial_shootdown_v1.txt"
    }
   ]
  },
  {
   "id": "S7",
   "comment": null,
   "origin": "Request, 2026-12-08",
   "cite": "Request in chat, 2026-12-08, with a facecam screenshot as the reference",
   "title": "Alan says the intro line to camera",
   "note": "\"use this screenshot as reference and make Alan say this intro \"Today we're surviving six stars in GTA 6\" no zoom in no upscaling just make him say that line nothing extra\"",
   "timeline": "The video's opening line, on the facecam: Alan in the red palm-print shirt, seated behind his mic with a controller, Alex at the left edge.",
   "plan": "His screenshot as the start frame, only resized to 1920x1080. From it, one take on each of MAGI-2, Kling 4.0 and Seedance 2.5 with the same prompt, 4 s: a locked-off camera, no zoom or pan, he says the line from about 0.5 s, then smiles into the camera. Nothing else.",
   "flags": [
    "The voice in these clips is the model's own, not Alan's. Versions with Alan's real voice, built from his own mic recording of the same line, were made for the edit and stay off this page.",
    "No zoom and no upscale, as asked: each take is shown at the model's own framing. Seedance was made at 720p and scaled to 1080 for this page only, so it is softer."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S7_introlinetocamera_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Intro line to camera",
     "status": "pick",
     "file": "clips/S7_introlinetocamera_magi2_1_1080p.mp4",
     "poster": "posters/S7_introlinetocamera_magi2_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 3473702,
     "route": "MAGI-2 from the start frame alone, 4.24 s at 25 fps, conformed to 29.97 at real speed from the start (120 frames, 4.0 s)",
     "review": "The closest likeness: face, curls, shirt, mic and room hold to the start frame, and the camera does not move. He says the line from 0.3 s to 3.4 s with one small hand gesture, then a closed-mouth smile into the camera to the end. Mouth shapes follow the words. Weak points: the voice is the model's, not Alan's (a version with his real voice is kept for the edit); the hand gesture is a little more than asked. Its own sound: the line, word for word (checked by transcript). AI-generated insert, not real footage.",
     "cost": "10 credits (4 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S7_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, used as is: only resized to 1920x1080. No image model was used."
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame: a young man with curly dark hair in a red palm-print shirt sits in a white gaming chair behind a black microphone on a boom arm, a white game controller in his hands, earphones in, looking straight into the camera. Behind him a bright room with a row of pastel bunk beds and a painted city skyline mural. A man in a blue shirt sits at the left edge, half out of frame.\n\nThe camera is locked off: no zoom, no pan, no cuts. The framing, light and focus stay exactly as in the start frame for the whole shot. He keeps exactly the face, hair and build he has in the start frame.\n\nAt exactly 0.5 seconds he says to the camera, clearly, upbeat, like the opening of a video, word for word: \"Today we're surviving six stars in GTA six.\" He finishes by 3.3 seconds, speaking in sync with the words, with small natural head and hand movements. Then he holds a confident smile, still looking into the camera, until the end.\n\nNothing else happens. Nobody else speaks, the man on the left stays still. No text, no captions, no music. Sound: only his voice in the room.",
     "promptFile": "prompts/S7_alan_intro_v1.txt"
    },
    {
     "key": "S7_introlinetocamera_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Intro line to camera",
     "status": "alt",
     "file": "clips/S7_introlinetocamera_kling40_1_1080p.mp4",
     "poster": "posters/S7_introlinetocamera_kling40_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 3247235,
     "route": "Kling 4.0 from the start frame alone, 4.04 s at 24 fps, conformed to 29.97 at real speed from the start (120 frames, 4.0 s)",
     "review": "Sharp and steady, with the line from the first frame to 3.4 s and a broad smile after. Weak points: he talks from frame one, with no beat before the line; the wide toothy grin reads less like Alan than MAGI-2's face; the mic's light changes from cyan to pink partway through. Its own sound: the line, word for word, in the model's voice (checked by transcript). AI-generated insert, not real footage.",
     "cost": "15 credits (4 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S7_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, used as is: only resized to 1920x1080. No image model was used."
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame: a young man with curly dark hair in a red palm-print shirt sits in a white gaming chair behind a black microphone on a boom arm, a white game controller in his hands, earphones in, looking straight into the camera. Behind him a bright room with a row of pastel bunk beds and a painted city skyline mural. A man in a blue shirt sits at the left edge, half out of frame.\n\nThe camera is locked off: no zoom, no pan, no cuts. The framing, light and focus stay exactly as in the start frame for the whole shot. He keeps exactly the face, hair and build he has in the start frame.\n\nAt exactly 0.5 seconds he says to the camera, clearly, upbeat, like the opening of a video, word for word: \"Today we're surviving six stars in GTA six.\" He finishes by 3.3 seconds, speaking in sync with the words, with small natural head and hand movements. Then he holds a confident smile, still looking into the camera, until the end.\n\nNothing else happens. Nobody else speaks, the man on the left stays still. No text, no captions, no music. Sound: only his voice in the room.",
     "promptFile": "prompts/S7_alan_intro_v1.txt"
    },
    {
     "key": "S7_introlinetocamera_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Intro line to camera",
     "status": "alt",
     "file": "clips/S7_introlinetocamera_seedance25_1_1080p.mp4",
     "poster": "posters/S7_introlinetocamera_seedance25_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 3913527,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, scaled to 1080 and conformed to 29.97 at real speed from the start (120 frames, 4.0 s)",
     "review": "The most animated read: the line from 0.3 s to 3.6 s with open-hand gestures, like a presenter, then a smile. Weak points: made at 720p, softer than the other two; the gestures are more than asked; the face drifts a little from the start frame. Its own sound: the line, word for word, in the model's voice (checked by transcript). AI-generated insert, not real footage.",
     "cost": "28 credits (4 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S7_start.jpg",
       "role": "Start frame",
       "note": "The supplied screenshot, used as is: only resized to 1920x1080. No image model was used."
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame: a young man with curly dark hair in a red palm-print shirt sits in a white gaming chair behind a black microphone on a boom arm, a white game controller in his hands, earphones in, looking straight into the camera. Behind him a bright room with a row of pastel bunk beds and a painted city skyline mural. A man in a blue shirt sits at the left edge, half out of frame.\n\nThe camera is locked off: no zoom, no pan, no cuts. The framing, light and focus stay exactly as in the start frame for the whole shot. He keeps exactly the face, hair and build he has in the start frame.\n\nAt exactly 0.5 seconds he says to the camera, clearly, upbeat, like the opening of a video, word for word: \"Today we're surviving six stars in GTA six.\" He finishes by 3.3 seconds, speaking in sync with the words, with small natural head and hand movements. Then he holds a confident smile, still looking into the camera, until the end.\n\nNothing else happens. Nobody else speaks, the man on the left stays still. No text, no captions, no music. Sound: only his voice in the room.",
     "promptFile": "prompts/S7_alan_intro_v1.txt"
    }
   ]
  },
  {
   "id": "S8",
   "comment": null,
   "origin": "Request, 2026-12-08",
   "cite": "Request in chat, 2026-12-08, for the same scene as S6",
   "title": "A close-up of the tank's cannon firing, in slow motion",
   "note": "\"I also want another shot in this scene. A close up slow motion shot of the tank canon firing.\"",
   "timeline": "The same moment as S6: in the V1 cut at about 3:58, seen from behind the tank. In Alex's run capture the tank fires at about 20:20.6 and the shell's trail reaches the helicopter a moment later. The game camera stays behind the tank, so the gun itself is never seen up close.",
   "plan": "A start frame made from the S6 reference and a frame of the capture: the camera close beside the turret of the desert-tan tank, its long gun raised toward the helicopter, small in the sky, with the hangar behind. From it, one take on each of MAGI-2, Kling 4.0 and Seedance 2.5 with the same prompt, 5 s at about quarter speed: a beat of stillness, then the muzzle flash, the recoil, a ring of smoke and the shell leaving.",
   "flags": [
    "The reference frame and the capture frame are not on this page: they are gameplay captures. The start frame was made from them by an image model, and its prompt is shown with it.",
    "Slow motion as made by each model, conformed frame for frame (no repeated frames). No HUD: a replay or cutscene angle."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S8_closeupthecannonfiresslowmotion_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Close-up: the cannon fires, slow motion",
     "status": "pick",
     "file": "clips/S8_closeupthecannonfiresslowmotion_kling40_1_1080p.mp4",
     "poster": "posters/S8_closeupthecannonfiresslowmotion_kling40_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 4598334,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps, conformed frame for frame to 29.97 (no repeated frames; 120 frames, 4.0 s)",
     "review": "Follows the brief most closely: a still beat, then at 0.8 s a blinding flash at the muzzle and a cone of fire toward the sky, the frame jolts and dust blows off the hull, and from 1.8 s thick white smoke rolls out of the muzzle and keeps billowing to the end, with the helicopter still small in the sky behind. Weak points: the flash tints the whole tank orange for a few frames; the barrel's recoil is slight. Its own sound: the cannon; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S8_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the S6 gameplay frame and a frame of the run capture a moment before the shot (both stay off this page): the camera moved in close beside the turret; the tank's colour, the helicopter, the hangar, sky and sun follow the frames.",
       "platePrompt": "Make a new 16:9 frame of the same moment as image 1: a cinematic close-up in the same photorealistic next-generation open-world action video game, rendered in its real-time game engine. Not live action, not a drawing. Image 2 is the same tank from behind a moment earlier and shows its colour and the setting more clearly.\n\nCAMERA: close to the tank, low beside the front of its turret, looking along the side of its main gun toward the muzzle. Shallow depth of field.\n\nSUBJECT: the long main gun barrel of the same desert-tan battle tank, big and sharp, running from the lower left of the frame up to the upper right, raised at about 30 degrees and aimed at the sky. The muzzle end is clearly visible right of centre with its dark open bore. The front edge of the tan turret fills the lower left corner, with scuffs, dust and dirt on the paint. Thin grey smoke drifts from the turret, as in the images. It has not fired yet.\n\nBACKGROUND, soft and out of focus: the same bright blue sky with thin wispy white clouds, the dark military helicopter small and high in the sky where the gun points, and at the bottom right the tops of the same long beige hangars.\n\nLIGHT, matching the images: the same high sun and warm midday light, hard highlights along the top of the barrel and short hard shadows.\n\nNo on-screen interface, no compass, no stars, no minimap, no targeting box, no text. No people visible.",
       "platePromptFile": "prompts/S8_cannon_start_plate_v1.txt"
      }
     ],
     "prompt": "A close-up of a battle tank's main gun firing, in dramatic slow motion. Gameplay from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: sharp rendering, bright midday sun, clear blue sky with thin wispy clouds, hard highlights. No people visible, no on-screen interface, no text.\n\nAs in the start frame: the camera is close beside the front of the desert-tan tank's turret. The long gun barrel runs from the lower left up to the upper right, aimed at the sky, its muzzle right of centre. The dark military helicopter is small and soft in the sky behind, the beige hangar soft at the bottom right. Thin grey smoke drifts from the turret.\n\nEverything moves in slow motion, about a quarter of real speed, like high-speed camera footage.\n\nTiming:\n- 0 to 1 s: stillness. The barrel holds steady, aimed up; the turret smoke drifts slowly.\n- At about 1 s: the gun fires. A blinding orange-white flash bursts from the muzzle, and a cone of fire and glowing gas blasts out of it toward the sky.\n- 1 to 2.5 s: the barrel recoils back toward the turret and the whole tank jolts. A thick ring of grey smoke and a ripple of hot air spread slowly outward from the muzzle; dust, grit and flakes of paint shake off the barrel and the turret into the air.\n- 2.5 to 5 s: a dense cloud of grey-white smoke rolls slowly out of the muzzle and curls up into the sky, lit orange from inside at first, then fading; the barrel settles back into place; sparks and embers drift down past the camera. The helicopter stays small in the background.\n\nCamera: steady and close, with a short shake when the gun fires, then still. No zoom.\n\nSound: a deep, slowed-down cannon boom with a long low rumble and a metallic ring, grit pattering on the hull. No speech, no music.",
     "promptFile": "prompts/S8_cannon_fire_v1.txt"
    },
    {
     "key": "S8_closeupthecannonfiresslowmotion_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Close-up: the cannon fires, slow motion",
     "status": "alt",
     "file": "clips/S8_closeupthecannonfiresslowmotion_magi2_1_1080p.mp4",
     "poster": "posters/S8_closeupthecannonfiresslowmotion_magi2_1_1080p.jpg",
     "seconds": 3.5,
     "res": "1920x1080",
     "bytes": 4442955,
     "route": "MAGI-2 from the start frame alone, 5.2 s at 25 fps, the first 4.2 s conformed frame for frame to 29.97 (no repeated frames; 105 frames, 3.5 s)",
     "review": "The biggest blast: at 0.4 s a white flash fills the right half of the frame, a long jet of flame streams from the muzzle to 1.7 s, then an orange fireball rolls out of it and turns to dark grey smoke, with sparks and grit flying. Weak points: it fires almost at once, with no beat before; the fireball reads more like an explosion at the muzzle than a gun's smoke; after 4.2 s the smoke vanishes and the shot drifts back to the start frame, so it is cut there (3.5 s). Its own sound: the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S8_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the S6 gameplay frame and a frame of the run capture a moment before the shot (both stay off this page): the camera moved in close beside the turret; the tank's colour, the helicopter, the hangar, sky and sun follow the frames.",
       "platePrompt": "Make a new 16:9 frame of the same moment as image 1: a cinematic close-up in the same photorealistic next-generation open-world action video game, rendered in its real-time game engine. Not live action, not a drawing. Image 2 is the same tank from behind a moment earlier and shows its colour and the setting more clearly.\n\nCAMERA: close to the tank, low beside the front of its turret, looking along the side of its main gun toward the muzzle. Shallow depth of field.\n\nSUBJECT: the long main gun barrel of the same desert-tan battle tank, big and sharp, running from the lower left of the frame up to the upper right, raised at about 30 degrees and aimed at the sky. The muzzle end is clearly visible right of centre with its dark open bore. The front edge of the tan turret fills the lower left corner, with scuffs, dust and dirt on the paint. Thin grey smoke drifts from the turret, as in the images. It has not fired yet.\n\nBACKGROUND, soft and out of focus: the same bright blue sky with thin wispy white clouds, the dark military helicopter small and high in the sky where the gun points, and at the bottom right the tops of the same long beige hangars.\n\nLIGHT, matching the images: the same high sun and warm midday light, hard highlights along the top of the barrel and short hard shadows.\n\nNo on-screen interface, no compass, no stars, no minimap, no targeting box, no text. No people visible.",
       "platePromptFile": "prompts/S8_cannon_start_plate_v1.txt"
      }
     ],
     "prompt": "A close-up of a battle tank's main gun firing, in dramatic slow motion. Gameplay from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: sharp rendering, bright midday sun, clear blue sky with thin wispy clouds, hard highlights. No people visible, no on-screen interface, no text.\n\nAs in the start frame: the camera is close beside the front of the desert-tan tank's turret. The long gun barrel runs from the lower left up to the upper right, aimed at the sky, its muzzle right of centre. The dark military helicopter is small and soft in the sky behind, the beige hangar soft at the bottom right. Thin grey smoke drifts from the turret.\n\nEverything moves in slow motion, about a quarter of real speed, like high-speed camera footage.\n\nTiming:\n- 0 to 1 s: stillness. The barrel holds steady, aimed up; the turret smoke drifts slowly.\n- At about 1 s: the gun fires. A blinding orange-white flash bursts from the muzzle, and a cone of fire and glowing gas blasts out of it toward the sky.\n- 1 to 2.5 s: the barrel recoils back toward the turret and the whole tank jolts. A thick ring of grey smoke and a ripple of hot air spread slowly outward from the muzzle; dust, grit and flakes of paint shake off the barrel and the turret into the air.\n- 2.5 to 5 s: a dense cloud of grey-white smoke rolls slowly out of the muzzle and curls up into the sky, lit orange from inside at first, then fading; the barrel settles back into place; sparks and embers drift down past the camera. The helicopter stays small in the background.\n\nCamera: steady and close, with a short shake when the gun fires, then still. No zoom.\n\nSound: a deep, slowed-down cannon boom with a long low rumble and a metallic ring, grit pattering on the hull. No speech, no music.",
     "promptFile": "prompts/S8_cannon_fire_v1.txt"
    },
    {
     "key": "S8_closeupthecannonfiresslowmotion_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Close-up: the cannon fires, slow motion",
     "status": "alt",
     "file": "clips/S8_closeupthecannonfiresslowmotion_seedance25_1_1080p.mp4",
     "poster": "posters/S8_closeupthecannonfiresslowmotion_seedance25_1_1080p.jpg",
     "seconds": 4.0,
     "res": "1920x1080",
     "bytes": 6084749,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, scaled to 1080 and conformed frame for frame to 29.97 (no repeated frames; 120 frames, 4.0 s)",
     "review": "A huge flash at 0.4 s that whites out the right of the frame, then a flame jet with the muzzle glowing red-hot to about 2 s, sparks drifting down past the camera. Weak points: it fires almost at once; the smoke spreads across the sky as haze and clears by 2.5 s, so the second half is a still barrel; the helicopter is lost in the smoke for a while; made at 720p, softer. Its own sound: the blast; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "35 credits (5 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S8_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the S6 gameplay frame and a frame of the run capture a moment before the shot (both stay off this page): the camera moved in close beside the turret; the tank's colour, the helicopter, the hangar, sky and sun follow the frames.",
       "platePrompt": "Make a new 16:9 frame of the same moment as image 1: a cinematic close-up in the same photorealistic next-generation open-world action video game, rendered in its real-time game engine. Not live action, not a drawing. Image 2 is the same tank from behind a moment earlier and shows its colour and the setting more clearly.\n\nCAMERA: close to the tank, low beside the front of its turret, looking along the side of its main gun toward the muzzle. Shallow depth of field.\n\nSUBJECT: the long main gun barrel of the same desert-tan battle tank, big and sharp, running from the lower left of the frame up to the upper right, raised at about 30 degrees and aimed at the sky. The muzzle end is clearly visible right of centre with its dark open bore. The front edge of the tan turret fills the lower left corner, with scuffs, dust and dirt on the paint. Thin grey smoke drifts from the turret, as in the images. It has not fired yet.\n\nBACKGROUND, soft and out of focus: the same bright blue sky with thin wispy white clouds, the dark military helicopter small and high in the sky where the gun points, and at the bottom right the tops of the same long beige hangars.\n\nLIGHT, matching the images: the same high sun and warm midday light, hard highlights along the top of the barrel and short hard shadows.\n\nNo on-screen interface, no compass, no stars, no minimap, no targeting box, no text. No people visible.",
       "platePromptFile": "prompts/S8_cannon_start_plate_v1.txt"
      }
     ],
     "prompt": "A close-up of a battle tank's main gun firing, in dramatic slow motion. Gameplay from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: sharp rendering, bright midday sun, clear blue sky with thin wispy clouds, hard highlights. No people visible, no on-screen interface, no text.\n\nAs in the start frame: the camera is close beside the front of the desert-tan tank's turret. The long gun barrel runs from the lower left up to the upper right, aimed at the sky, its muzzle right of centre. The dark military helicopter is small and soft in the sky behind, the beige hangar soft at the bottom right. Thin grey smoke drifts from the turret.\n\nEverything moves in slow motion, about a quarter of real speed, like high-speed camera footage.\n\nTiming:\n- 0 to 1 s: stillness. The barrel holds steady, aimed up; the turret smoke drifts slowly.\n- At about 1 s: the gun fires. A blinding orange-white flash bursts from the muzzle, and a cone of fire and glowing gas blasts out of it toward the sky.\n- 1 to 2.5 s: the barrel recoils back toward the turret and the whole tank jolts. A thick ring of grey smoke and a ripple of hot air spread slowly outward from the muzzle; dust, grit and flakes of paint shake off the barrel and the turret into the air.\n- 2.5 to 5 s: a dense cloud of grey-white smoke rolls slowly out of the muzzle and curls up into the sky, lit orange from inside at first, then fading; the barrel settles back into place; sparks and embers drift down past the camera. The helicopter stays small in the background.\n\nCamera: steady and close, with a short shake when the gun fires, then still. No zoom.\n\nSound: a deep, slowed-down cannon boom with a long low rumble and a metallic ring, grit pattering on the hull. No speech, no music.",
     "promptFile": "prompts/S8_cannon_fire_v1.txt"
    }
   ]
  },
  {
   "id": "S9",
   "comment": null,
   "origin": "Request, 2026-12-09",
   "cite": "Request in chat, 2026-12-09, with a reference photo and an audio reference",
   "title": "Outro: Tanner wins, then the bag of cash knocks him down",
   "note": "\"The man should be celebrating and say \"Alright let's GO! I won!.\" Then he says \"Alright now where's my mon-\" but he is cut off when a big duffel bag filled with stacks of cash that had been thrown at him from offscreen, hits him in the chest and knocks him to the ground. the clip should be about 10 seconds long total.\"",
   "timeline": "The outro, cut with the team's camera footage of the bunk-bed set (Canon3B_0042). Only Tanner, in the gold shirt, is in the shot.",
   "plan": "A start frame made from his reference photo with the two other people removed, the set filled in behind them. From it, one 10 s take on each of MAGI-2, Kling 4.0 and Seedance 2.5: he celebrates and shouts the first line, asks for his money, a duffel bag of cash flies in from the left and knocks him flat, and the camera follows him to the floor. His supplied audio is the voice: Seedance was given it as a reference; on the other two it replaces the model's voice, line by line, over the take's own sound with the model's voice removed.",
   "flags": [
    "His reference photo and his audio are not on this page. The clips here carry the models' own voices (Seedance: only its sound effects); the versions with his audio go to him by file.",
    "AI-generated people, not real footage: the face can drift from the real Tanner, and each review says where."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S9_outrothewinthenthebagofcash_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Outro: the win, then the bag of cash",
     "status": "pick",
     "file": "clips/S9_outrothewinthenthebagofcash_seedance25_1_1080p.mp4",
     "poster": "posters/S9_outrothewinthenthebagofcash_seedance25_1_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 16126312,
     "route": "Seedance 2.5 from the start frame with his audio attached as a reference, 10 s at 720p, 24 fps, scaled to 1080 and conformed to 29.97 at real speed (299 frames, 9.98 s)",
     "review": "Made with his audio as a reference, so his mouth follows his own recording. He uncrosses his arms and pumps his fists through \"Alright, let's GO! I won!\" (0.3 to 2.6 s), rubs his hands and looks left for \"Alright, now where's my mon-\" (2.9 to 4.1 s), and at 4.0 s the black bag, stuffed with cash, flies in from the left and knocks him off his feet. He lands on his back by about 5 s and the camera tilts down to him lying spread out under the open bag, cash all around, his face in view, to the end. Weak points: made at 720p, so softer than the other two; it added its own \"OH NO!\", more cries and a sigh after his lines (the edit version has his audio alone over the take's thuds); his face is a little longer than in the photo. Sound on this page: only the thuds and the room. AI-generated insert, not real footage.",
     "cost": "70 credits (10 s at 720p, start frame plus his audio)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S9_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1 edit of his reference photo of the bunk-bed set (the photo stays off this page): the two other people removed and the set filled in behind them; Tanner, his pose and the rest of the set unchanged.",
       "platePrompt": "Edit image 1. Keep it a real photograph: the same frame from the same 4K cinema camera, photorealistic, with the same lens, framing, focus, exposure, colour, warm pink light and fine grain. Not a drawing, not a render.\n\nREMOVE the two other people: the young man in the dark blue palm-leaf shirt cut off at the left edge, and the person with curly hair in the white, green and black jacket and white hoodie in the middle-left. Fill the space they covered with the same set behind them, continued naturally: the white bunk wall with its glowing strip light, the open bunk bays with the purple and red bedding, the hanging plants, the artificial green grass floor, and the painted city skyline backdrop above. No new people, nobody cut off at the edges, no ghost outlines.\n\nKEEP the man in the gold shirt exactly as he is, in the same place in the frame, same size, same pose and same expression: arms crossed, big laughing smile, looking toward the camera. Same face, same curly dark brown hair, same small earring, the shiny gold satin short-sleeved shirt with the gold paisley collar and placket and rolled sleeves, the silver chain, the black watch on his left wrist, the black bracelet, and the tattoos on his forearm. Do not change his face, his age or his build.\n\nKEEP the rest of the set unchanged: the blue sign with the white palm trees at the top, the skyline backdrop, the bunk bays on the right with the gold bedding, the pink wall at the right edge.\n\nNo text added, no logos added, no watermark.",
       "platePromptFile": "prompts/S9_outro_start_plate_v1.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 10 second shot, no cuts.\n\nVOICE: the attached audio is his voice. He speaks exactly the words in the attached audio, in his own voice, lip-synced, at the same moments as the audio: \"Alright, let's GO! I won!\" from 0.1 to 2.5 s, \"Alright, now where's my mon-\" from 2.7 to 4.0 s, then \"OH!\" at 4.0 s and \"OH!\" again at 5.1 s.\n\nSUBJECT: one young man with curly dark brown hair, a small earring and a big laughing smile, in a shiny gold satin short-sleeved shirt with a gold paisley collar, a silver chain, a black watch and a tattooed forearm. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nSETTING: the same bright set as the start frame: a white wall of bunk bays with red, purple and gold bedding, a glowing strip light along the top, hanging plants, a painted city skyline backdrop and a blue sign with white palm trees above, and an artificial green grass floor. Nothing in the set appears or disappears.\n\nCAMERA: handheld by a camera operator standing in front of him, with a light natural sway the whole time. It stays on him: when he falls it tilts down and follows him to the floor. No zoom, no cuts.\n\nACTION:\n0 to 2.5 s: he uncrosses his arms and celebrates, pumping both fists and bouncing on his feet, shouting \"Alright, let's GO! I won!\"\n2.7 to 4.0 s: he settles, rubs his hands together, looks off to the left of the frame expecting his prize and says \"Alright, now where's my mon-\"\nAt exactly 4.0 s: a big black duffel bag, unzipped and stuffed with banded stacks of hundred-dollar bills, is thrown in hard from off-screen left and hits him square in the middle of his body, cutting off his word. A few stacks of cash fly out of the bag.\n4.0 to 5.4 s: the heavy bag knocks him straight off his feet. He falls backward and lands flat on his back on the green grass floor, the bag landing on top of him, yelling \"OH!\" and \"OH!\".\n5.4 to 10 s: he lies on his back on the grass, pinned under the heavy bag of cash, stacks of money around him, groaning and dazed, arms spread. He does not get up.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: his voice from the attached audio and the sounds of the room: the thump of the bag and the thud of his fall. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S9_outro_seedance_v1.txt"
    },
    {
     "key": "S9_outrothewinthenthebagofcash_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Outro: the win, then the bag of cash",
     "status": "alt",
     "file": "clips/S9_outrothewinthenthebagofcash_kling40_1_1080p.mp4",
     "poster": "posters/S9_outrothewinthenthebagofcash_kling40_1_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 16503536,
     "route": "Kling 4.0 from the start frame alone, 10 s at 24 fps, conformed to 29.97 at real speed (299 frames, 9.98 s)",
     "review": "The closest likeness and the sharpest picture: he jumps toward the camera with his fists up (0.5 to 2.5 s), rubs his hands and turns to the left, and the bag hits him at about 5.0 s and carries him to the floor. Weak points: heavy motion blur on his face while he jumps (0.5 to 1.5 s); the bag hits 0.6 s later than asked and his second line runs slow, so a real voice cannot follow his mouth exactly there; on the floor the bag lies over his face and chest and his trousers turn gold. Its own sound: both lines and \"Oh!\" in the model's voice, with crowd-like noise under the celebration (checked by transcript). AI-generated insert, not real footage.",
     "cost": "37.5 credits (10 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S9_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1 edit of his reference photo of the bunk-bed set (the photo stays off this page): the two other people removed and the set filled in behind them; Tanner, his pose and the rest of the set unchanged.",
       "platePrompt": "Edit image 1. Keep it a real photograph: the same frame from the same 4K cinema camera, photorealistic, with the same lens, framing, focus, exposure, colour, warm pink light and fine grain. Not a drawing, not a render.\n\nREMOVE the two other people: the young man in the dark blue palm-leaf shirt cut off at the left edge, and the person with curly hair in the white, green and black jacket and white hoodie in the middle-left. Fill the space they covered with the same set behind them, continued naturally: the white bunk wall with its glowing strip light, the open bunk bays with the purple and red bedding, the hanging plants, the artificial green grass floor, and the painted city skyline backdrop above. No new people, nobody cut off at the edges, no ghost outlines.\n\nKEEP the man in the gold shirt exactly as he is, in the same place in the frame, same size, same pose and same expression: arms crossed, big laughing smile, looking toward the camera. Same face, same curly dark brown hair, same small earring, the shiny gold satin short-sleeved shirt with the gold paisley collar and placket and rolled sleeves, the silver chain, the black watch on his left wrist, the black bracelet, and the tattoos on his forearm. Do not change his face, his age or his build.\n\nKEEP the rest of the set unchanged: the blue sign with the white palm trees at the top, the skyline backdrop, the bunk bays on the right with the gold bedding, the pink wall at the right edge.\n\nNo text added, no logos added, no watermark.",
       "platePromptFile": "prompts/S9_outro_start_plate_v1.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 10 second shot, no cuts.\n\nSUBJECT: one young man with curly dark brown hair, a small earring and a big laughing smile, in a shiny gold satin short-sleeved shirt with a gold paisley collar, a silver chain, a black watch and a tattooed forearm. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nSETTING: the same bright set as the start frame: a white wall of bunk bays with red, purple and gold bedding, a glowing strip light along the top, hanging plants, a painted city skyline backdrop and a blue sign with white palm trees above, and an artificial green grass floor. Nothing in the set appears or disappears.\n\nCAMERA: handheld by a camera operator standing in front of him, with a light natural sway the whole time. It stays on him: when he falls it tilts down and follows him to the floor. No zoom, no cuts.\n\nACTION:\n0 to 0.5 s: he uncrosses his arms, grinning.\n0.5 to 2.9 s: he celebrates, pumping both fists and bouncing on his feet, and shouts to the camera: \"Alright, let's GO! I won!\"\n3.1 to 4.4 s: he settles, rubs his hands together, looks off to the left of the frame expecting his prize and says: \"Alright, now where's my mon-\"\nAt exactly 4.4 s: a big black duffel bag, unzipped and stuffed with banded stacks of hundred-dollar bills, is thrown in hard from off-screen left and hits him square in the middle of his body, cutting off his word. A few stacks of cash fly out of the bag.\n4.4 to 5.8 s: the heavy bag knocks him straight off his feet. He falls backward and lands flat on his back on the green grass floor, the bag landing on top of him. He yells \"OH!\" as it hits and \"OH!\" again as he lands.\n5.8 to 10 s: he lies on his back on the grass, pinned under the heavy bag of cash, stacks of money around him, groaning and dazed, arms spread. He does not get up.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: only his voice and the sounds of the room: the thump of the bag and the thud of his fall. He says exactly those words and nothing else. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S9_outro_v1.txt"
    },
    {
     "key": "S9_outrothewinthenthebagofcash_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Outro: the win, then the bag of cash",
     "status": "alt",
     "file": "clips/S9_outrothewinthenthebagofcash_magi2_1_1080p.mp4",
     "poster": "posters/S9_outrothewinthenthebagofcash_magi2_1_1080p.jpg",
     "seconds": 10.0,
     "res": "1920x1080",
     "bytes": 17643979,
     "route": "MAGI-2 from the start frame alone, 10 s at 25 fps, conformed to 29.97 at real speed (299 frames, 9.98 s)",
     "review": "The clearest story: he unfolds his arms and pumps his fists through the first line (0.7 to 3.0 s), rubs his hands for the second (from 3.4 s), the bag flies in from the left at 4.4 s and hits him at 4.55 s with cash bursting out, and he goes down; the camera tilts down and ends looking straight down at him spread out under the open bag with stacks of cash around. Weak points: his face drifts furthest from Tanner's while he celebrates (1 to 2.5 s); on the floor his head is tipped back and his face is hardly seen; he wears black shorts there. Its own sound: both lines and \"Oh!\" in the model's voice (checked by transcript). AI-generated insert, not real footage.",
     "cost": "25 credits (10 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S9_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1 edit of his reference photo of the bunk-bed set (the photo stays off this page): the two other people removed and the set filled in behind them; Tanner, his pose and the rest of the set unchanged.",
       "platePrompt": "Edit image 1. Keep it a real photograph: the same frame from the same 4K cinema camera, photorealistic, with the same lens, framing, focus, exposure, colour, warm pink light and fine grain. Not a drawing, not a render.\n\nREMOVE the two other people: the young man in the dark blue palm-leaf shirt cut off at the left edge, and the person with curly hair in the white, green and black jacket and white hoodie in the middle-left. Fill the space they covered with the same set behind them, continued naturally: the white bunk wall with its glowing strip light, the open bunk bays with the purple and red bedding, the hanging plants, the artificial green grass floor, and the painted city skyline backdrop above. No new people, nobody cut off at the edges, no ghost outlines.\n\nKEEP the man in the gold shirt exactly as he is, in the same place in the frame, same size, same pose and same expression: arms crossed, big laughing smile, looking toward the camera. Same face, same curly dark brown hair, same small earring, the shiny gold satin short-sleeved shirt with the gold paisley collar and placket and rolled sleeves, the silver chain, the black watch on his left wrist, the black bracelet, and the tattoos on his forearm. Do not change his face, his age or his build.\n\nKEEP the rest of the set unchanged: the blue sign with the white palm trees at the top, the skyline backdrop, the bunk bays on the right with the gold bedding, the pink wall at the right edge.\n\nNo text added, no logos added, no watermark.",
       "platePromptFile": "prompts/S9_outro_start_plate_v1.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 10 second shot, no cuts.\n\nSUBJECT: one young man with curly dark brown hair, a small earring and a big laughing smile, in a shiny gold satin short-sleeved shirt with a gold paisley collar, a silver chain, a black watch and a tattooed forearm. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nSETTING: the same bright set as the start frame: a white wall of bunk bays with red, purple and gold bedding, a glowing strip light along the top, hanging plants, a painted city skyline backdrop and a blue sign with white palm trees above, and an artificial green grass floor. Nothing in the set appears or disappears.\n\nCAMERA: handheld by a camera operator standing in front of him, with a light natural sway the whole time. It stays on him: when he falls it tilts down and follows him to the floor. No zoom, no cuts.\n\nACTION:\n0 to 0.5 s: he uncrosses his arms, grinning.\n0.5 to 2.9 s: he celebrates, pumping both fists and bouncing on his feet, and shouts to the camera: \"Alright, let's GO! I won!\"\n3.1 to 4.4 s: he settles, rubs his hands together, looks off to the left of the frame expecting his prize and says: \"Alright, now where's my mon-\"\nAt exactly 4.4 s: a big black duffel bag, unzipped and stuffed with banded stacks of hundred-dollar bills, is thrown in hard from off-screen left and hits him square in the middle of his body, cutting off his word. A few stacks of cash fly out of the bag.\n4.4 to 5.8 s: the heavy bag knocks him straight off his feet. He falls backward and lands flat on his back on the green grass floor, the bag landing on top of him. He yells \"OH!\" as it hits and \"OH!\" again as he lands.\n5.8 to 10 s: he lies on his back on the grass, pinned under the heavy bag of cash, stacks of money around him, groaning and dazed, arms spread. He does not get up.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: only his voice and the sounds of the room: the thump of the bag and the thud of his fall. He says exactly those words and nothing else. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S9_outro_v1.txt"
    }
   ]
  },
  {
   "id": "S10",
   "comment": null,
   "origin": "Request, 2026-12-09",
   "cite": "Request in chat, 2026-12-09, with an audio reference, the shot after S9",
   "title": "Outro, next shot: Tanner pinned under the bag says \"subscribe\"",
   "note": "\"the man in the gold shirt is lying on the ground pinned underneath the duffle bag of cash and says the dialogue in the audio reference. Use that audio in the video. I want the image quality, character, and setting to be the same as the last video. The shot is a close up and moves as if shot on a handheld camera.\"",
   "timeline": "Straight after S9, the last shot of the outro. The line in his audio: \"Uh, subscribe for more videos!\"",
   "plan": "A close-up start frame made from the last frame of the S9 MAGI-2 take (the bag, the cash, the floor, how he lies) and the S9 start frame (his face): Tanner on his back on the grass, the open bag of cash across him, looking up at the camera. From it, one 5 s take on each of MAGI-2, Kling 4.0 and Seedance 2.5 (Seedance with his audio as a reference). All three models held the camera still despite the prompt, so a handheld sway (slow drift, a bob and a slight roll) was added to every take in post. His audio replaces the voice on all three for the edit. Round 13 (2026-12-11), asked to keep the composition and the sound and fix the face: the face in the start frame was repainted from facecam photos of the real man in the gold shirt; Kling 4.0 and Seedance 2.5 then edited Kling take 1 with that face as the reference (one change only), and MAGI-2 made a fresh take from the new start frame. The same post (29.97, 149 frames, the same handheld sway) went on all three.",
   "flags": [
    "His audio is not on this page. Kling and MAGI-2 clips carry the models' own voices, the Seedance take 1 clip only its room sound and Seedance take 2 Kling take 1's voice; the versions with his audio go to him by file.",
    "The handheld movement is added in post (the picture is scaled up 10% to make room for it), not made by the models.",
    "Takes 2 are the Round 13 face fix; takes 1 are kept below for comparison."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S10_closeuppinnedunderthebagsubscribe_kling40_2_1080p",
     "model": "Kling 4.0",
     "take": "2",
     "variant": "Close-up: pinned under the bag, \"subscribe\"",
     "status": "pick",
     "file": "clips/S10_closeuppinnedunderthebagsubscribe_kling40_2_1080p.mp4",
     "poster": "posters/S10_closeuppinnedunderthebagsubscribe_kling40_2_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4334790,
     "route": "Kling 4.0 Edit video on the Round 11 Kling take (take 1), one change: his face, from the new start frame and two facecam photos of the real man as references; then the Round 11 post unchanged: conformed to 29.97 at real speed (149 frames, 4.97 s) and the same handheld sway (same settings, so the same movement)",
     "review": "Take 1 with a new face and nothing else changed: the framing, the sway, every head movement, the \"Uh...\" and the line from 1.8 s and the grin all land on the same frames (mouth movement matches take 1 at r=0.97 with no lag; the sound matches at r=0.99). His face is now much closer to the real man: a narrower face, pale grey-green eyes, a thin straight nose, thinner lips and fairer skin. Weak points: the jaw is still a little wide; the picture is a touch cooler and paler than take 1. Its own sound (the model's voice), level matched to take 1. AI-generated insert, not real footage.",
     "cost": "22.5 credits (Kling 4.0 Edit video, 5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S10_start_v3.jpg",
       "role": "Start frame (MAGI-2) and face reference (edits)",
       "note": "Nano Banana 2.1, made from the Round 11 start frame with the face blurred out and painted back in from four facecam photos of the real man in the gold shirt (the photos stay off this page): a longer, narrower face, pale grey-green eyes, a thin straight nose and thinner lips. Everything else in the frame is unchanged.",
       "platePrompt": "Image 1 is a photo of a young man lying on his back on green artificial grass under a black duffel bag full of cash. His face in image 1 is blurred out. Paint his face in, sharp and real: it is the face of the man in images 2 to 5 (four photos of the same real man in the same gold shirt). He must be instantly recognisable as that man.\n\nHIS FACE, from images 2 to 5: a long, narrow face with high cheekbones and a slim, narrow jaw and chin; pale light grey-green eyes under slightly heavy lids; straight dark eyebrows; a long, thin, straight nose; thin lips; fair skin with a faint flush; dark brown hair in loose curls on top, some curls falling onto his forehead. A small stud earring.\n\nPOSE AND EXPRESSION: as the blurred head in image 1: lying flat, the back of his head on the grass, chin slightly raised, face turned up toward the camera above him, looking into the camera with his eyes half open, a dazed, weak, happy grin with his teeth showing a little. The head stays exactly where it is in image 1, the same size.\n\nKEEP EVERYTHING ELSE in image 1 exactly: the gold satin shirt with the gold paisley collar, the silver chain, his arms, the duffel bag and cash, the grass, the framing, the warm light, the colour, the focus and the fine film grain. Use images 2 to 5 for his face and hair only, not their room, chair, microphone or earphone cable.\n\nPhotorealistic, a real photo from a 4K cinema camera, the face lit by the same warm light as the rest of image 1. No text, no watermark.",
       "platePromptFile": "prompts/S10_pinned_start_plate_v3_face.txt"
      }
     ],
     "prompt": "Edit this video with one change only: the man's face becomes the face of the man in the reference images.\n\nThe video is 5 seconds of a handheld close-up from above: a young man in a gold satin shirt lies on his back on green artificial grass, pinned under a black duffel bag full of cash. He groans \"Uh,\" then looks up into the camera with a weak grin and says \"subscribe for more videos!\", then lets his head drop back, still grinning.\n\nTHE NEW FACE, from the reference images (the same real man): a long, narrow face with high cheekbones and a slim, narrow jaw and chin; pale light grey-green eyes under slightly heavy lids; straight dark eyebrows; a long, thin, straight nose; thin lips; fair skin with a faint flush; dark brown curly hair. The first reference image shows that face in this exact shot, lying on the grass. He must look like that man in every frame.\n\nEverything else stays exactly as it is in the video, frame for frame: the position and size of his head, every movement of his head and eyes, his mouth movements and the timing of every word, his expressions, the gold shirt with the paisley collar, the silver chain, the stud earring, his arms, the bag and the cash, the grass, the camera framing and movement, the warm light, the colour and the fine grain. He is the only person in the shot.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no text, no music. Keep the original sound.",
     "promptFile": "prompts/S10_pinned_face_edit_v2.txt"
    },
    {
     "key": "S10_closeuppinnedunderthebagsubscribe_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Close-up: pinned under the bag, \"subscribe\"",
     "status": "alt",
     "file": "clips/S10_closeuppinnedunderthebagsubscribe_kling40_1_1080p.mp4",
     "poster": "posters/S10_closeuppinnedunderthebagsubscribe_kling40_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4735961,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps, conformed to 29.97 at real speed (149 frames, 4.97 s), handheld sway added in post",
     "review": "He lies dazed under the bag, eyes closed with a faint smile, lets out \"Uh...\", and from 1.8 s looks up into the camera and says \"subscribe for more videos\", then breaks into a wide grin and tips his head back to the end. Face, curls, shirt, chain and the bag hold to the start frame. Weak points: the model held the camera still, so the handheld sway is added in post; the grin at the end is broad. Its own sound: the line in the model's voice (checked by transcript). AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S10_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the last frame of the S9 MAGI-2 take (the bag, the cash, the floor and how he lies) and the S9 start frame (his face): a close-up from above of Tanner pinned under the open bag of cash, looking up at the camera.",
       "platePrompt": "Make a new 16:9 frame: a close-up of the same moment as image 1, as a real photograph from the same 4K cinema camera, photorealistic, with the same warm pink light, colour and fine grain as both images. Not a drawing, not a render.\n\nImage 1 shows the scene from above: the man lying flat on his back on the artificial green grass floor, pinned under the big black duffel bag stuffed with banded stacks of hundred-dollar bills, loose stacks of cash on the grass around him. Image 2 shows the same man standing, with his face clearly: use it for his face, hair and clothes.\n\nCAMERA: a handheld camera held close above him and a little to one side, looking down at his face. The frame holds his head and shoulders and the top of the bag lying across his body, filling the lower part of the frame. Not from above his feet.\n\nHIM: exactly the man in image 2: the same face, the same curly dark brown hair spread on the grass, the small earring, the gold satin shirt with the gold paisley collar, the silver chain. He lies on his back, head on the grass, eyes open and looking up toward the camera, dazed, with a weak, pained grin. His arms are out to the sides on the grass.\n\nTHE BAG: the same big black nylon duffel bag as image 1, unzipped, packed with stacks of hundred-dollar bills, lying heavily across his body. A few loose stacks of cash lie on the grass beside his head and shoulders.\n\nSETTING: only the green grass floor around him is in view, a little soft at the edges. No other people, no hands, no text, no logos, no watermark.",
       "platePromptFile": "prompts/S10_pinned_start_plate_v1.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 5 second close-up, no cuts.\n\nSUBJECT: the same young man with curly dark brown hair, a small earring and a gold satin shirt with a gold paisley collar, lying flat on his back on an artificial green grass floor, pinned under a big heavy black duffel bag stuffed with stacks of hundred-dollar bills that lies across his body. Loose stacks of cash lie on the grass around him. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nCAMERA: a handheld close-up from a camera operator standing over him, looking down at his face and the bag. Natural handheld movement the whole time: small drifts, sways and a slight bob, as if the operator is breathing and adjusting. It stays close on him. No zoom, no cuts.\n\nACTION:\n0 to 0.7 s: he lies still under the bag, dazed, eyes half closed.\nAt 0.7 s: he lets out a weak groan, \"Uh,\".\n1.6 to 3.5 s: he turns his eyes up to the camera with a weak, pained grin and says, a little out of breath: \"subscribe for more videos!\"\n3.5 to 5 s: his head drops back onto the grass and he stays pinned under the bag, still grinning weakly. He does not get up and the bag does not move off him.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: only his voice and the quiet sounds of the room. He says exactly those words and nothing else. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S10_pinned_v1.txt"
    },
    {
     "key": "S10_closeuppinnedunderthebagsubscribe_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Close-up: pinned under the bag, \"subscribe\"",
     "status": "alt",
     "file": "clips/S10_closeuppinnedunderthebagsubscribe_magi2_1_1080p.mp4",
     "poster": "posters/S10_closeuppinnedunderthebagsubscribe_magi2_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4582325,
     "route": "MAGI-2 from the start frame alone, 5.2 s at 25 fps, conformed to 29.97 at real speed (149 frames, 4.97 s), handheld sway added in post",
     "review": "Much the same: eyes closed at first, then from about 2 s he looks up and says the line, ending in a grin. Weak points: the model held the camera still, so the handheld sway is added in post; little mouth movement on \"Uh\". Its own sound: the line in the model's voice and a soft whoosh (checked by transcript). AI-generated insert, not real footage.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S10_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the last frame of the S9 MAGI-2 take (the bag, the cash, the floor and how he lies) and the S9 start frame (his face): a close-up from above of Tanner pinned under the open bag of cash, looking up at the camera.",
       "platePrompt": "Make a new 16:9 frame: a close-up of the same moment as image 1, as a real photograph from the same 4K cinema camera, photorealistic, with the same warm pink light, colour and fine grain as both images. Not a drawing, not a render.\n\nImage 1 shows the scene from above: the man lying flat on his back on the artificial green grass floor, pinned under the big black duffel bag stuffed with banded stacks of hundred-dollar bills, loose stacks of cash on the grass around him. Image 2 shows the same man standing, with his face clearly: use it for his face, hair and clothes.\n\nCAMERA: a handheld camera held close above him and a little to one side, looking down at his face. The frame holds his head and shoulders and the top of the bag lying across his body, filling the lower part of the frame. Not from above his feet.\n\nHIM: exactly the man in image 2: the same face, the same curly dark brown hair spread on the grass, the small earring, the gold satin shirt with the gold paisley collar, the silver chain. He lies on his back, head on the grass, eyes open and looking up toward the camera, dazed, with a weak, pained grin. His arms are out to the sides on the grass.\n\nTHE BAG: the same big black nylon duffel bag as image 1, unzipped, packed with stacks of hundred-dollar bills, lying heavily across his body. A few loose stacks of cash lie on the grass beside his head and shoulders.\n\nSETTING: only the green grass floor around him is in view, a little soft at the edges. No other people, no hands, no text, no logos, no watermark.",
       "platePromptFile": "prompts/S10_pinned_start_plate_v1.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 5 second close-up, no cuts.\n\nSUBJECT: the same young man with curly dark brown hair, a small earring and a gold satin shirt with a gold paisley collar, lying flat on his back on an artificial green grass floor, pinned under a big heavy black duffel bag stuffed with stacks of hundred-dollar bills that lies across his body. Loose stacks of cash lie on the grass around him. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nCAMERA: a handheld close-up from a camera operator standing over him, looking down at his face and the bag. Natural handheld movement the whole time: small drifts, sways and a slight bob, as if the operator is breathing and adjusting. It stays close on him. No zoom, no cuts.\n\nACTION:\n0 to 0.7 s: he lies still under the bag, dazed, eyes half closed.\nAt 0.7 s: he lets out a weak groan, \"Uh,\".\n1.6 to 3.5 s: he turns his eyes up to the camera with a weak, pained grin and says, a little out of breath: \"subscribe for more videos!\"\n3.5 to 5 s: his head drops back onto the grass and he stays pinned under the bag, still grinning weakly. He does not get up and the bag does not move off him.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: only his voice and the quiet sounds of the room. He says exactly those words and nothing else. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S10_pinned_v1.txt"
    },
    {
     "key": "S10_closeuppinnedunderthebagsubscribe_magi2_2_1080p",
     "model": "MAGI-2",
     "take": "2",
     "variant": "Close-up: pinned under the bag, \"subscribe\"",
     "status": "alt",
     "file": "clips/S10_closeuppinnedunderthebagsubscribe_magi2_2_1080p.mp4",
     "poster": "posters/S10_closeuppinnedunderthebagsubscribe_magi2_2_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4460649,
     "route": "MAGI-2 regenerated from the new start frame with the Round 11 prompt, 5.2 s at 25 fps, conformed to 29.97 at real speed (149 frames, 4.97 s), the same handheld sway added in post",
     "review": "A fresh take, so new timing: \"Ugh\" at the start, eyes closed until about 2 s, then he looks up and says the line from 2.5 s and ends in a grin. The face is close to the real man (narrow face, pale eyes), about as close as Kling take 2. Weak points: the framing and timing are not take 1's, which is what he asked to keep. Its own sound (the model's voice). AI-generated insert, not real footage.",
     "cost": "12.5 credits (5 s at 1080p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S10_start_v3.jpg",
       "role": "Start frame (MAGI-2) and face reference (edits)",
       "note": "Nano Banana 2.1, made from the Round 11 start frame with the face blurred out and painted back in from four facecam photos of the real man in the gold shirt (the photos stay off this page): a longer, narrower face, pale grey-green eyes, a thin straight nose and thinner lips. Everything else in the frame is unchanged.",
       "platePrompt": "Image 1 is a photo of a young man lying on his back on green artificial grass under a black duffel bag full of cash. His face in image 1 is blurred out. Paint his face in, sharp and real: it is the face of the man in images 2 to 5 (four photos of the same real man in the same gold shirt). He must be instantly recognisable as that man.\n\nHIS FACE, from images 2 to 5: a long, narrow face with high cheekbones and a slim, narrow jaw and chin; pale light grey-green eyes under slightly heavy lids; straight dark eyebrows; a long, thin, straight nose; thin lips; fair skin with a faint flush; dark brown hair in loose curls on top, some curls falling onto his forehead. A small stud earring.\n\nPOSE AND EXPRESSION: as the blurred head in image 1: lying flat, the back of his head on the grass, chin slightly raised, face turned up toward the camera above him, looking into the camera with his eyes half open, a dazed, weak, happy grin with his teeth showing a little. The head stays exactly where it is in image 1, the same size.\n\nKEEP EVERYTHING ELSE in image 1 exactly: the gold satin shirt with the gold paisley collar, the silver chain, his arms, the duffel bag and cash, the grass, the framing, the warm light, the colour, the focus and the fine film grain. Use images 2 to 5 for his face and hair only, not their room, chair, microphone or earphone cable.\n\nPhotorealistic, a real photo from a 4K cinema camera, the face lit by the same warm light as the rest of image 1. No text, no watermark.",
       "platePromptFile": "prompts/S10_pinned_start_plate_v3_face.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 5 second close-up, no cuts.\n\nSUBJECT: the same young man with curly dark brown hair, a small earring and a gold satin shirt with a gold paisley collar, lying flat on his back on an artificial green grass floor, pinned under a big heavy black duffel bag stuffed with stacks of hundred-dollar bills that lies across his body. Loose stacks of cash lie on the grass around him. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nCAMERA: a handheld close-up from a camera operator standing over him, looking down at his face and the bag. Natural handheld movement the whole time: small drifts, sways and a slight bob, as if the operator is breathing and adjusting. It stays close on him. No zoom, no cuts.\n\nACTION:\n0 to 0.7 s: he lies still under the bag, dazed, eyes half closed.\nAt 0.7 s: he lets out a weak groan, \"Uh,\".\n1.6 to 3.5 s: he turns his eyes up to the camera with a weak, pained grin and says, a little out of breath: \"subscribe for more videos!\"\n3.5 to 5 s: his head drops back onto the grass and he stays pinned under the bag, still grinning weakly. He does not get up and the bag does not move off him.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: only his voice and the quiet sounds of the room. He says exactly those words and nothing else. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S10_pinned_v1.txt"
    },
    {
     "key": "S10_closeuppinnedunderthebagsubscribe_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Close-up: pinned under the bag, \"subscribe\"",
     "status": "alt",
     "file": "clips/S10_closeuppinnedunderthebagsubscribe_seedance25_1_1080p.mp4",
     "poster": "posters/S10_closeuppinnedunderthebagsubscribe_seedance25_1_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4168946,
     "route": "Seedance 2.5 from the start frame with his audio attached as a reference, 5 s at 720p, 24 fps, scaled to 1080 and conformed to 29.97 at real speed (149 frames, 4.97 s), handheld sway added in post",
     "review": "Given his audio as a reference, but it did not keep the audio's timing: he grins first, says the line from about 2.3 s, and ends with a closed-eye smile. Weak points: 720p, softer; the model held the camera still, so the handheld sway is added in post; the line comes about 1.2 s later than in his audio. Sound on this page: only the room. AI-generated insert, not real footage.",
     "cost": "35 credits (5 s at 720p, start frame plus his audio)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S10_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the last frame of the S9 MAGI-2 take (the bag, the cash, the floor and how he lies) and the S9 start frame (his face): a close-up from above of Tanner pinned under the open bag of cash, looking up at the camera.",
       "platePrompt": "Make a new 16:9 frame: a close-up of the same moment as image 1, as a real photograph from the same 4K cinema camera, photorealistic, with the same warm pink light, colour and fine grain as both images. Not a drawing, not a render.\n\nImage 1 shows the scene from above: the man lying flat on his back on the artificial green grass floor, pinned under the big black duffel bag stuffed with banded stacks of hundred-dollar bills, loose stacks of cash on the grass around him. Image 2 shows the same man standing, with his face clearly: use it for his face, hair and clothes.\n\nCAMERA: a handheld camera held close above him and a little to one side, looking down at his face. The frame holds his head and shoulders and the top of the bag lying across his body, filling the lower part of the frame. Not from above his feet.\n\nHIM: exactly the man in image 2: the same face, the same curly dark brown hair spread on the grass, the small earring, the gold satin shirt with the gold paisley collar, the silver chain. He lies on his back, head on the grass, eyes open and looking up toward the camera, dazed, with a weak, pained grin. His arms are out to the sides on the grass.\n\nTHE BAG: the same big black nylon duffel bag as image 1, unzipped, packed with stacks of hundred-dollar bills, lying heavily across his body. A few loose stacks of cash lie on the grass beside his head and shoulders.\n\nSETTING: only the green grass floor around him is in view, a little soft at the edges. No other people, no hands, no text, no logos, no watermark.",
       "platePromptFile": "prompts/S10_pinned_start_plate_v1.txt"
      }
     ],
     "prompt": "Real camera footage, continuing exactly from the start frame. One continuous 5 second close-up, no cuts.\n\nVOICE: the attached audio is his voice. He speaks exactly the words in the attached audio, in his own voice, lip-synced, at the same moments as the audio: a weak \"Uh,\" at 0.2 s, then \"subscribe for more videos!\" from 1.1 to 3.0 s.\n\nSUBJECT: the same young man with curly dark brown hair, a small earring and a gold satin shirt with a gold paisley collar, lying flat on his back on an artificial green grass floor, pinned under a big heavy black duffel bag stuffed with stacks of hundred-dollar bills that lies across his body. Loose stacks of cash lie on the grass around him. He keeps exactly the face, hair, build and clothes he has in the start frame. He is the only person in the shot.\n\nCAMERA: a handheld close-up from a camera operator standing over him, looking down at his face and the bag. Natural handheld movement the whole time: small drifts, sways and a slight bob, as if the operator is breathing and adjusting. It stays close on him. No zoom, no cuts.\n\nACTION:\n0 to 0.6 s: he lies under the bag, dazed, and lets out a weak \"Uh,\".\n1.1 to 3.0 s: he turns his eyes up to the camera with a weak, pained grin and says, a little out of breath: \"subscribe for more videos!\"\n3.0 to 5 s: his head drops back onto the grass and he stays pinned under the bag, still grinning weakly. He does not get up and the bag does not move off him.\n\nLOOK: photorealistic, the same as the start frame: 4K cinema camera, the same warm pink light, colour, focus and fine grain. Real people, not a render, not animation.\n\nAUDIO: his voice from the attached audio and the quiet sounds of the room. Nobody else speaks. No subtitles, no text, no background music.",
     "promptFile": "prompts/S10_pinned_seedance_v1.txt"
    },
    {
     "key": "S10_closeuppinnedunderthebagsubscribe_seedance25_2_1080p",
     "model": "Seedance 2.5",
     "take": "2",
     "variant": "Close-up: pinned under the bag, \"subscribe\"",
     "status": "alt",
     "file": "clips/S10_closeuppinnedunderthebagsubscribe_seedance25_2_1080p.mp4",
     "poster": "posters/S10_closeuppinnedunderthebagsubscribe_seedance25_2_1080p.jpg",
     "seconds": 5.0,
     "res": "1920x1080",
     "bytes": 4312109,
     "route": "Seedance 2.5 Edit on the Round 11 Kling take (Kling take 1), same prompt and references as Kling take 2, made at 720p and scaled to 1080; then the Round 11 post: 149 frames at 29.97, the same handheld sway",
     "review": "Keeps take 1's timing and framing exactly (mouth movement r=0.97 with no lag), but the face barely changed: still the broad face and darker eyes of take 1. Softer at 720p. Not an improvement on the face, which was the point. Its own sound (take 1's model voice). AI-generated insert, not real footage.",
     "cost": "38 credits (Seedance 2.5 Edit, the whole 5 s clip at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S10_start_v3.jpg",
       "role": "Start frame (MAGI-2) and face reference (edits)",
       "note": "Nano Banana 2.1, made from the Round 11 start frame with the face blurred out and painted back in from four facecam photos of the real man in the gold shirt (the photos stay off this page): a longer, narrower face, pale grey-green eyes, a thin straight nose and thinner lips. Everything else in the frame is unchanged.",
       "platePrompt": "Image 1 is a photo of a young man lying on his back on green artificial grass under a black duffel bag full of cash. His face in image 1 is blurred out. Paint his face in, sharp and real: it is the face of the man in images 2 to 5 (four photos of the same real man in the same gold shirt). He must be instantly recognisable as that man.\n\nHIS FACE, from images 2 to 5: a long, narrow face with high cheekbones and a slim, narrow jaw and chin; pale light grey-green eyes under slightly heavy lids; straight dark eyebrows; a long, thin, straight nose; thin lips; fair skin with a faint flush; dark brown hair in loose curls on top, some curls falling onto his forehead. A small stud earring.\n\nPOSE AND EXPRESSION: as the blurred head in image 1: lying flat, the back of his head on the grass, chin slightly raised, face turned up toward the camera above him, looking into the camera with his eyes half open, a dazed, weak, happy grin with his teeth showing a little. The head stays exactly where it is in image 1, the same size.\n\nKEEP EVERYTHING ELSE in image 1 exactly: the gold satin shirt with the gold paisley collar, the silver chain, his arms, the duffel bag and cash, the grass, the framing, the warm light, the colour, the focus and the fine film grain. Use images 2 to 5 for his face and hair only, not their room, chair, microphone or earphone cable.\n\nPhotorealistic, a real photo from a 4K cinema camera, the face lit by the same warm light as the rest of image 1. No text, no watermark.",
       "platePromptFile": "prompts/S10_pinned_start_plate_v3_face.txt"
      }
     ],
     "prompt": "Edit this video with one change only: the man's face becomes the face of the man in the reference images.\n\nThe video is 5 seconds of a handheld close-up from above: a young man in a gold satin shirt lies on his back on green artificial grass, pinned under a black duffel bag full of cash. He groans \"Uh,\" then looks up into the camera with a weak grin and says \"subscribe for more videos!\", then lets his head drop back, still grinning.\n\nTHE NEW FACE, from the reference images (the same real man): a long, narrow face with high cheekbones and a slim, narrow jaw and chin; pale light grey-green eyes under slightly heavy lids; straight dark eyebrows; a long, thin, straight nose; thin lips; fair skin with a faint flush; dark brown curly hair. The first reference image shows that face in this exact shot, lying on the grass. He must look like that man in every frame.\n\nEverything else stays exactly as it is in the video, frame for frame: the position and size of his head, every movement of his head and eyes, his mouth movements and the timing of every word, his expressions, the gold shirt with the paisley collar, the silver chain, the stud earring, his arms, the bag and the cash, the grass, the camera framing and movement, the warm light, the colour and the fine grain. He is the only person in the shot.\n\nDo not smooth, slow down, stabilise, reframe, sharpen or regrade the video. No subtitles, no text, no music. Keep the original sound.",
     "promptFile": "prompts/S10_pinned_face_edit_v2.txt"
    }
   ]
  },
  {
   "id": "S11",
   "comment": null,
   "origin": "Request, 2026-12-10",
   "cite": "Request in chat, 2026-12-10, with a gameplay screenshot",
   "title": "Jason hits an adrenaline shot to his arm, a slow-motion cutscene",
   "note": "\"use this screenshot as reference, i want you to make me like a cinematic slow motion high quality shot of Jason hitting and adrenalin shot to his arm. use the screen shot as reference for Jasons outfit, the environment and the graphics. I want this shot to look like a cutscene out of GTA. i NEED IT TO BE 2 seconds and 7 frames\"",
   "timeline": "A new moment: the screenshot (Jason from behind, shirtless with a sling harness, a rifle on his back and red-orange shorts, on a sunny suburban street with a white pickup, palms, power lines, a white wall and a chain-link fence) is not in the V1 cut's 2 s scan. Where it goes in the edit is the editor's call. Length asked for: 2 s 7 frames, 67 frames at 29.97.",
   "plan": "A start frame made from the screenshot: the same man, outfit, street and game graphics, seen from the front in a low, close cutscene angle, holding an adrenaline auto-injector pen with an orange tip. From it, one take on each of MAGI-2, Kling 4.0 and Seedance 2.5 with the same prompt, 5 s at about a third of real speed: he lifts the pen, presses it to his upper arm, it clicks, a jolt of energy runs through him and he looks up, ready. Each take is cut to the 67 frames around the hit.",
   "flags": [
    "The screenshot is not on this page: it is a gameplay capture. The start frame was made from it by an image model, and its prompt is shown with it.",
    "The first prompt (v1, needle-like wording: slams, veins, sweat) was refused by MAGI-2 as NSFW, credits refunded. All three takes use the softer v2 prompt: a medical adrenaline pen (like an EpiPen) pressed to his arm.",
    "Slow motion as made by each model, conformed frame for frame (no repeated frames) to 67 frames. No HUD: a cutscene angle."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S11_slowmotioncutscenetheadrenalineshot_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Slow-motion cutscene: the adrenaline shot",
     "status": "pick",
     "file": "clips/S11_slowmotioncutscenetheadrenalineshot_kling40_1_1080p.mp4",
     "poster": "posters/S11_slowmotioncutscenetheadrenalineshot_kling40_1_1080p.jpg",
     "seconds": 2.2,
     "res": "1920x1080",
     "bytes": 3624715,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps; source 0.9 to 3.7 s conformed frame for frame to 29.97 (no repeated frames; 67 frames, 2 s 7 frames)",
     "review": "The clearest hit: from the first frame the orange tip of the pen is pressed into the outside of his upper left arm, he shifts his grip and pushes it in, then from 1.0 s his head tips back, mouth open, as the rush hits, and at 1.9 s he flings the pen away, the orange pen spinning off past the camera as the clip ends. The street, truck, wall, bloom and his harness and rifle hold steady. Weak points: no wind-up, the pen is already on the arm when the clip starts; the toss is cut mid-swing (the source goes on to him facing the camera, fists up, if a longer cut is wanted). Its own sound: whoosh and effects; no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S11_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the gameplay screenshot (which stays off this page): the same man, outfit, street and game look, turned to face a low, close cutscene camera, with the adrenaline pen in his right hand. No HUD.",
       "platePrompt": "Make a new 16:9 frame: a cinematic cutscene shot from the same photorealistic next-generation open-world crime action video game as image 1, rendered in its real-time game engine with the same graphics: the same soft bloom, warm hazy sunlight, glowing highlights and slightly washed-out tropical colour. Not live action, not a drawing.\n\nThe same man as in image 1, now seen from the front. CAMERA: a low, close three-quarter angle from his front left, framing him from the waist up, his face and his upper left arm big in the frame, shallow depth of field like a film cutscene.\n\nSUBJECT, matching image 1 exactly: a fit, tanned man in his thirties, shirtless, short dark messy hair, dark stubble beard, wearing the same baggy red-orange shorts and the same black tactical sling harness across his bare chest and shoulders, with the same black assault rifle slung on his back, its stock showing behind his shoulder. He is tense and sweating, jaw clenched, breathing hard, looking down at his left arm. In his right fist he grips a chunky adrenaline auto-injector pen with a bright orange tip, raised and about to be slammed into the side of his upper left arm. It has not touched his arm yet.\n\nSETTING, the same place as image 1, soft and out of focus behind him: the sunny suburban street with the white two-tone pickup truck parked under big leafy trees, palm trees, a wooden power pole and power lines against the bright hazy sky, the white stucco wall with square pillars and the tall chain-link fence at the right.\n\nLIGHT: the same bright afternoon sun from behind him and to the right, a warm rim light on his shoulders and hair, bloom around the sky, warm bounce light on his face.\n\nA clean cutscene frame: no on-screen interface, no minimap, no health bars, no crosshair, no weapon icon, no ammo count, no text, no subtitles, no logos.",
       "platePromptFile": "prompts/S11_adrenaline_start_plate_v1.txt"
      }
     ],
     "prompt": "A cinematic slow-motion cutscene from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: soft bloom, warm hazy afternoon sun, glowing highlights, washed-out tropical colour. No on-screen interface, no text.\n\nAs in the start frame: the game's hero, with short dark hair and stubble, the black harness, the red-orange shorts, standing on the sunny suburban street with the white pickup truck under the trees, the palm trees and power lines, the white wall and the chain-link fence. In his right hand he holds a medical adrenaline auto-injector pen (like an EpiPen) with an orange tip: the game's health boost item.\n\nEverything moves in slow motion, about a third of real speed, like high-speed camera footage.\n\nTiming:\n- 0 to 0.8 s: he lifts the pen, focused, breathing hard, eyes on his left arm.\n- At about 1 s: he presses the orange tip firmly against the outside of his upper left arm and the pen clicks. Dust and droplets of water drift off his skin, sparkling in the sunlight.\n- 1 to 2.5 s: he holds it there. His whole body tenses with a jolt of energy, his head tips back, his eyes go wide and he lets out a deep breath.\n- 2.5 to 5 s: he lowers the pen and tosses it aside, rolls his shoulders, then looks straight into the camera, fired up and ready, fists clenched.\n\nCamera: a slow cinematic push-in toward his face and arm, with a small shake at the moment the pen clicks. Shallow depth of field, the street soft behind him.\n\nSound: a slowed-down whoosh, a sharp click from the pen, a deep heartbeat thump, a long heavy exhale. No speech, no music.",
     "promptFile": "prompts/S11_adrenaline_v2.txt"
    },
    {
     "key": "S11_slowmotioncutscenetheadrenalineshot_magi2_1_1080p",
     "model": "MAGI-2",
     "take": "1",
     "variant": "Slow-motion cutscene: the adrenaline shot",
     "status": "alt",
     "file": "clips/S11_slowmotioncutscenetheadrenalineshot_magi2_1_1080p.mp4",
     "poster": "posters/S11_slowmotioncutscenetheadrenalineshot_magi2_1_1080p.jpg",
     "seconds": 2.2,
     "res": "1920x1080",
     "bytes": 2987429,
     "route": "MAGI-2 from the start frame alone, 5.2 s at 25 fps; source 0.6 to 3.3 s conformed frame for frame to 29.97 (no repeated frames; 67 frames, 2 s 7 frames)",
     "review": "Sharp and steady, with a slow push-in: he holds the pen in both hands at his chest, then from 0.5 s lifts his head and stares up, breathing out. Weak points: the pen never touches his arm, so there is no hit; little happens in the 67 frames. Its own sound: effects only, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "12.5 credits (5 s at 1080p; a first try with the v1 prompt was refused as NSFW and refunded)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S11_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the gameplay screenshot (which stays off this page): the same man, outfit, street and game look, turned to face a low, close cutscene camera, with the adrenaline pen in his right hand. No HUD.",
       "platePrompt": "Make a new 16:9 frame: a cinematic cutscene shot from the same photorealistic next-generation open-world crime action video game as image 1, rendered in its real-time game engine with the same graphics: the same soft bloom, warm hazy sunlight, glowing highlights and slightly washed-out tropical colour. Not live action, not a drawing.\n\nThe same man as in image 1, now seen from the front. CAMERA: a low, close three-quarter angle from his front left, framing him from the waist up, his face and his upper left arm big in the frame, shallow depth of field like a film cutscene.\n\nSUBJECT, matching image 1 exactly: a fit, tanned man in his thirties, shirtless, short dark messy hair, dark stubble beard, wearing the same baggy red-orange shorts and the same black tactical sling harness across his bare chest and shoulders, with the same black assault rifle slung on his back, its stock showing behind his shoulder. He is tense and sweating, jaw clenched, breathing hard, looking down at his left arm. In his right fist he grips a chunky adrenaline auto-injector pen with a bright orange tip, raised and about to be slammed into the side of his upper left arm. It has not touched his arm yet.\n\nSETTING, the same place as image 1, soft and out of focus behind him: the sunny suburban street with the white two-tone pickup truck parked under big leafy trees, palm trees, a wooden power pole and power lines against the bright hazy sky, the white stucco wall with square pillars and the tall chain-link fence at the right.\n\nLIGHT: the same bright afternoon sun from behind him and to the right, a warm rim light on his shoulders and hair, bloom around the sky, warm bounce light on his face.\n\nA clean cutscene frame: no on-screen interface, no minimap, no health bars, no crosshair, no weapon icon, no ammo count, no text, no subtitles, no logos.",
       "platePromptFile": "prompts/S11_adrenaline_start_plate_v1.txt"
      }
     ],
     "prompt": "A cinematic slow-motion cutscene from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: soft bloom, warm hazy afternoon sun, glowing highlights, washed-out tropical colour. No on-screen interface, no text.\n\nAs in the start frame: the game's hero, with short dark hair and stubble, the black harness, the red-orange shorts, standing on the sunny suburban street with the white pickup truck under the trees, the palm trees and power lines, the white wall and the chain-link fence. In his right hand he holds a medical adrenaline auto-injector pen (like an EpiPen) with an orange tip: the game's health boost item.\n\nEverything moves in slow motion, about a third of real speed, like high-speed camera footage.\n\nTiming:\n- 0 to 0.8 s: he lifts the pen, focused, breathing hard, eyes on his left arm.\n- At about 1 s: he presses the orange tip firmly against the outside of his upper left arm and the pen clicks. Dust and droplets of water drift off his skin, sparkling in the sunlight.\n- 1 to 2.5 s: he holds it there. His whole body tenses with a jolt of energy, his head tips back, his eyes go wide and he lets out a deep breath.\n- 2.5 to 5 s: he lowers the pen and tosses it aside, rolls his shoulders, then looks straight into the camera, fired up and ready, fists clenched.\n\nCamera: a slow cinematic push-in toward his face and arm, with a small shake at the moment the pen clicks. Shallow depth of field, the street soft behind him.\n\nSound: a slowed-down whoosh, a sharp click from the pen, a deep heartbeat thump, a long heavy exhale. No speech, no music.",
     "promptFile": "prompts/S11_adrenaline_v2.txt"
    },
    {
     "key": "S11_slowmotioncutscenetheadrenalineshot_seedance25_1_1080p",
     "model": "Seedance 2.5",
     "take": "1",
     "variant": "Slow-motion cutscene: the adrenaline shot",
     "status": "alt",
     "file": "clips/S11_slowmotioncutscenetheadrenalineshot_seedance25_1_1080p.mp4",
     "poster": "posters/S11_slowmotioncutscenetheadrenalineshot_seedance25_1_1080p.jpg",
     "seconds": 2.2,
     "res": "1920x1080",
     "bytes": 3522924,
     "route": "Seedance 2.5 from the start frame alone, made at 720p, 24 fps, scaled to 1080; source 0.4 to 3.2 s conformed frame for frame to 29.97 (no repeated frames; 67 frames, 2 s 7 frames)",
     "review": "The best beat: he raises the pen tip-up in front of his face, then brings it down onto his left arm at about 0.5 s, and from 1.3 s his head tips back as it takes hold. Weak points: made at 720p, so softer; where the pen meets the arm is hidden behind his forearm, so the hit reads less clearly than Kling's. Its own sound, quiet (-25 LUFS); no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "35 credits (5 s at 720p)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S11_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from the gameplay screenshot (which stays off this page): the same man, outfit, street and game look, turned to face a low, close cutscene camera, with the adrenaline pen in his right hand. No HUD.",
       "platePrompt": "Make a new 16:9 frame: a cinematic cutscene shot from the same photorealistic next-generation open-world crime action video game as image 1, rendered in its real-time game engine with the same graphics: the same soft bloom, warm hazy sunlight, glowing highlights and slightly washed-out tropical colour. Not live action, not a drawing.\n\nThe same man as in image 1, now seen from the front. CAMERA: a low, close three-quarter angle from his front left, framing him from the waist up, his face and his upper left arm big in the frame, shallow depth of field like a film cutscene.\n\nSUBJECT, matching image 1 exactly: a fit, tanned man in his thirties, shirtless, short dark messy hair, dark stubble beard, wearing the same baggy red-orange shorts and the same black tactical sling harness across his bare chest and shoulders, with the same black assault rifle slung on his back, its stock showing behind his shoulder. He is tense and sweating, jaw clenched, breathing hard, looking down at his left arm. In his right fist he grips a chunky adrenaline auto-injector pen with a bright orange tip, raised and about to be slammed into the side of his upper left arm. It has not touched his arm yet.\n\nSETTING, the same place as image 1, soft and out of focus behind him: the sunny suburban street with the white two-tone pickup truck parked under big leafy trees, palm trees, a wooden power pole and power lines against the bright hazy sky, the white stucco wall with square pillars and the tall chain-link fence at the right.\n\nLIGHT: the same bright afternoon sun from behind him and to the right, a warm rim light on his shoulders and hair, bloom around the sky, warm bounce light on his face.\n\nA clean cutscene frame: no on-screen interface, no minimap, no health bars, no crosshair, no weapon icon, no ammo count, no text, no subtitles, no logos.",
       "platePromptFile": "prompts/S11_adrenaline_start_plate_v1.txt"
      }
     ],
     "prompt": "A cinematic slow-motion cutscene from a photorealistic next-generation open-world action video game, the same real-time game engine look as the start frame: soft bloom, warm hazy afternoon sun, glowing highlights, washed-out tropical colour. No on-screen interface, no text.\n\nAs in the start frame: the game's hero, with short dark hair and stubble, the black harness, the red-orange shorts, standing on the sunny suburban street with the white pickup truck under the trees, the palm trees and power lines, the white wall and the chain-link fence. In his right hand he holds a medical adrenaline auto-injector pen (like an EpiPen) with an orange tip: the game's health boost item.\n\nEverything moves in slow motion, about a third of real speed, like high-speed camera footage.\n\nTiming:\n- 0 to 0.8 s: he lifts the pen, focused, breathing hard, eyes on his left arm.\n- At about 1 s: he presses the orange tip firmly against the outside of his upper left arm and the pen clicks. Dust and droplets of water drift off his skin, sparkling in the sunlight.\n- 1 to 2.5 s: he holds it there. His whole body tenses with a jolt of energy, his head tips back, his eyes go wide and he lets out a deep breath.\n- 2.5 to 5 s: he lowers the pen and tosses it aside, rolls his shoulders, then looks straight into the camera, fired up and ready, fists clenched.\n\nCamera: a slow cinematic push-in toward his face and arm, with a small shake at the moment the pen clicks. Shallow depth of field, the street soft behind him.\n\nSound: a slowed-down whoosh, a sharp click from the pen, a deep heartbeat thump, a long heavy exhale. No speech, no music.",
     "promptFile": "prompts/S11_adrenaline_v2.txt"
    }
   ]
  },
  {
   "id": "S12",
   "comment": null,
   "origin": "Request, 2026-12-11",
   "cite": "Request in chat, 2026-12-11, with a webcam screenshot and a comic cover for the costume",
   "title": "Kat as Batwoman, 2 seconds",
   "note": "\"use this screenshot as reference and make Kat looks like a batwomen, video only needs to be 2 seconds\"",
   "timeline": "A new insert: Kat on the webcam in the bunk-bed room, in her gaming chair with the controller and the boom mic, now in a Batwoman costume. Where it goes in the edit is the editor's call. Length asked for: 2 s, 60 frames at 29.97.",
   "plan": "A start frame made from the screenshot: the same room, chair, mic, controller and webcam framing, Kat in a Batwoman costume (cowl with bat ears, black suit with a red bat symbol, red gloves, red cape) with her own pink hair and face, so she still reads as Kat. From it, one 5 s take on each of Kling 4.0, MAGI-2 and Seedance 2.5: she smirks into the camera, tilts her head and nods. Each take is cut to the best 2 s at real speed.",
   "flags": [
    "The screenshot and the comic cover are not on this page. The start frame was made from them by an image model, and its prompt is shown with it.",
    "A red-hair version (the comic's own look) was tried first; her own pink hair keeps her recognisable, so it was kept.",
    "Seedance 2.5 refused the shot as NSFW three times (two prompts, and a matte, armoured costume), credits refunded each time. MAGI-2 made its take, but Higgsfield holds it behind a rights confirmation for a real person's likeness."
   ],
   "refs": [],
   "takes": [
    {
     "key": "S12_katasbatwomanonthewebcam_kling40_1_1080p",
     "model": "Kling 4.0",
     "take": "1",
     "variant": "Kat as Batwoman on the webcam",
     "status": "pick",
     "file": "clips/S12_katasbatwomanonthewebcam_kling40_1_1080p.mp4",
     "poster": "posters/S12_katasbatwomanonthewebcam_kling40_1_1080p.jpg",
     "seconds": 2.0,
     "res": "1920x1080",
     "bytes": 1376474,
     "route": "Kling 4.0 from the start frame alone, 5 s at 24 fps; source 0.5 to 2.5 s conformed to 29.97 at real speed (60 frames, 2 s 00f)",
     "review": "She closes her mouth into a confident smirk at the camera, tilts her head to one side and winks, smiling. The costume, her pink hair, the chair, the mic with its blue ring, the controller and the room hold steady, and the webcam framing does not move. Weak points: during the tilt the left ear of the cowl swings out sideways and bends like soft rubber; after 3.2 s (not in this cut) the cowl changes shape. Its own sound: quiet room tone, no speech (checked by transcript). AI-generated insert, not real footage.",
     "cost": "18.75 credits (5 s at 1080p from a start frame)",
     "fps": "29.97",
     "assets": [
      {
       "file": "assets/S12_start.jpg",
       "role": "Start frame",
       "note": "Nano Banana 2.1, made from his webcam screenshot of Kat and a comic cover of Batwoman for the costume (both stay off this page): the same room, chair, microphone, controller and framing, Kat in a Batwoman costume with her own pink hair, freckles and natural lips.",
       "platePrompt": "Image 1 is a webcam frame of a young woman sitting in a white gaming chair in a room with green artificial grass, holding a white game controller, with a black microphone on a boom arm in front of her. Image 2 is comic book art of Batwoman, for her costume only.\n\nEdit image 1 with one change: she is now dressed as Batwoman, a real, well-made full costume in the style of image 2, worn for real in this room.\n\nTHE COSTUME, from image 2: a black cowl covering the top of her head, her forehead and around her eyes, with two tall pointed bat ears; her own eyes show through the eye holes. Her own long, straight pastel pink hair, exactly as in image 1, flows out from under the cowl over her shoulders and down her back. A black suit with a satin sheen that covers her from neck to ankles, with a red bat symbol across the chest. Red gloves with small fins on the forearms, a red belt, a long red cape with a scalloped edge falling over the back and arms of the chair.\n\nSHE STAYS THE SAME PERSON, recognisable at a glance: her face below the cowl is copied from image 1, not restyled: her slim face and narrow chin, the tip of her small nose, her thin natural lips in their own pale pink colour (no lipstick, no makeup change), her teeth as in image 1, her fair skin with its light freckles. Through the eye holes, her own dark eyes and lashes. Around her neck, the same thin plain gold chain as in image 1, with no letters or nameplate. The same pose: seated, leaning a little forward, both hands holding the white controller in her lap, looking into the camera, mouth slightly open as if mid-sentence.\n\nKEEP EVERYTHING ELSE in image 1 exactly: the camera position, the wide webcam lens and its slight edge stretch, the framing, the white gaming chair, the black boom arm and microphone with its blue light ring, the white controller, the row of bunk-bed cubbies behind her, the neon-lit city mural and the MOTEL sign, the plants, the green artificial grass, the person's arm and knee at the left edge, the white chairs at the right edge, the lighting and the colour.\n\nPhotorealistic, a real frame from a webcam stream, not a drawing. No text, no watermark.",
       "platePromptFile": "prompts/S12_batwoman_start_plate_v2.txt"
      }
     ],
     "prompt": "Real footage from a live gaming stream, filmed by a fixed webcam with a wide lens. A young woman with long pastel pink hair, dressed as Batwoman (a black cowl with tall pointed bat ears, a black suit with a red bat symbol on the chest, red gloves, a red cape), sits in a white gaming chair holding a white game controller in her lap, a black microphone on a boom arm in front of her.\n\nShe is looking straight into the camera. She closes her mouth and breaks into a slow, confident smirk, tilts her head a little to one side, then gives one small nod, still looking into the camera. Her thumbs stay on the controller. Her pink hair and the cape move a little with her. Natural movement at real speed.\n\nThe camera does not move at all: the same fixed webcam framing from the first frame to the last. Behind her the room stays still: the row of bunk-bed cubbies, the neon city mural with the MOTEL sign, the plants, the green artificial grass, the white chairs.\n\nSound: quiet room tone only. She does not speak. No music, no text, no subtitles.",
     "promptFile": "prompts/S12_batwoman_v1.txt"
    }
   ]
  }
 ]
};
