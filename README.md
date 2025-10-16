# Text Prompter

A standalone HTML application for reading text files with navigation and logging capabilities.

## Features

- **File Upload**: Load any .txt file
- **Navigation**: Use arrow keys or buttons to move between text segments
- **Reading Log**: Tracks what has been read with timestamps
- **Progress Tracking**: Visual progress bar shows reading progress
- **Keyboard Controls**: 
  - `←` / `→` Arrow keys: Navigate between segments
  - `Space`: Mark current segment as read (auto-advances)
- **Log Export**: Download reading session log as JSON

## How to Use

1. **Open the Application**: Open `index.html` in any modern web browser
2. **Upload Text File**: Click "Choose a text file" and select your .txt file
3. **Navigate**: Use arrow keys or buttons to move through text segments
4. **Mark as Read**: Press Space or click "Mark as Read" to log reading progress
5. **Export Log**: Click "Download Log" to save your reading session data

## Text Processing

The application automatically splits your text file into segments based on:
- Double line breaks (paragraphs)
- Each segment becomes a separate prompter screen

## Log Data

The reading log includes:
- Timestamp of each action
- Segment navigation history
- Text segments marked as read
- Session metadata (file name, start time, total segments)

## Browser Compatibility

Works with all modern browsers (Chrome, Firefox, Safari, Edge).
No internet connection required - runs completely offline.

## File Structure

```
text-prompter/
├── index.html          # Main application file
└── README.md          # This file
```

Simply open `index.html` in your browser to start using the text prompter!
