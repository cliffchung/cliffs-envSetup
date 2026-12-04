// Firefox performance prefs for Apple M1/M2 Macs (no hardware AV1 decoder).
// setup_environment.sh copies this into Firefox profiles on M1/M2 only;
// M3 and later decode AV1 in hardware and don't need it.
// user.js is re-applied on every Firefox start; delete a line (and reset the
// pref in about:config) to undo.

// YouTube etc.: AV1 is decoded in software on M1/M2. With this off, sites
// fall back to VP9, which is hardware-decoded.
user_pref("media.av1.enabled", false);

// Video calls: software AV1 and VP9 encoding measured 26-30 ms per 720p frame
// on an M1 Max (budget at 30 fps is 33 ms); VP8 measured 4-7 ms. Keep calls
// on VP8/H.264.
user_pref("media.webrtc.codec.video.av1.enabled", false);
user_pref("media.peerconnection.video.vp9_enabled", false);
