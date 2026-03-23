# Mica City Study Hub

## Current State
New project — no existing code.

## Requested Changes (Diff)

### Add
- Short video learning platform for students, OTT/story-style
- Subject categories: Math, Science, History, English, etc.
- Vertical short video player (Stories/TikTok style) with like, comment, share
- Home feed with horizontal category carousels
- Video detail page with title, description, subject tag, view count, likes
- Upload video functionality for admins (blob storage)
- Search/browse by subject
- Role-based access: admin can upload/manage, students can watch/interact
- Authorization system (login/register)

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: subjects list, video metadata (title, description, subject, videoUrl, thumbnailUrl, views, likes), comments
2. Backend APIs: getVideos, getVideosBySubject, addVideo (admin), likeVideo, addComment, getComments, incrementView
3. Frontend: dark OTT-style UI, home feed with carousels by subject, fullscreen stories player, search, upload modal for admins
4. Auth: login/register, admin vs student roles
5. Blob storage: video uploads and thumbnails
