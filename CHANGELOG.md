# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-11-18

### Added
- Initial release of Twicaster Chrome Extension
- VOD download with time-range selection
- Live streaming recording support (tc.livehls media.m3u8 detection)
- Current playback time capture from video player
- Tabbed UI: VOD / LIVE / Recording / History
- Time preset buttons (±5min, ±30min, ±1hour, max duration)
- Parallel segment downloads (3 concurrent)
- Retry logic with exponential backoff (3 retries)
- Progress callbacks for download/processing stages
- FFmpeg.wasm integration for client-side MP4 concatenation
- AbortController support for cancellation
- Stream delete (individual) and clear all functionality
- About modal with author, license, and disclaimer
- Storage usage display in footer
- Japanese/English disclaimer in README and About modal

### Technical
- Manifest V3 with service worker background
- chrome.debugger API (v1.3) for Network domain interception
- Offscreen document for FFmpeg.wasm (AUDIO_PLAYBACK, CLIPBOARD reasons)
- Content script for video.currentTime polling (1s interval)
- HLS playlist parsing (master.m3u8, media.m3u8)
- Live metadata extraction: EXT-X-PROGRAM-DATE-TIME, EXT-X-SERVER-CONTROL:can-skip-until
- Live end-time validation (clamped to current server time)
- web_accessible_resources for FFmpeg core (~32MB wasm)

### Fixed
- FFmpeg.wasm corePath → coreURL API mismatch
- Segment fetching headers (Cookie, Origin, Referer, User-Agent with credentials: 'include')
- concat.list path resolution in FFmpeg virtual FS
- Filename collision handling (browser saveAs dialog)

## [Unreleased]

### Planned
- IndexedDB resume support for long recordings
- Settings persistence (default quality, output folder, parallel count)
- GitHub Actions CI/CD pipeline
- Chrome Web Store publication