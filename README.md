# Secure Gesture-Controlled Metaverse Room

A multiplayer 3D room in the browser, controlled by hand gestures, with login and end-to-end encrypted chat.

## Features
- 3D room built with Three.js
- Hand gesture movement using MediaPipe
- Registration and login with bcrypt password hashing
- Real-time multiplayer with Socket.IO
- Chat encrypted with AES-GCM (key derived from a shared passphrase using PBKDF2)
- Login rate limiting

## Gestures
| Gesture | Action |
| --- | --- |
| Index finger up | Forward |
| Two Fingers (V) | Turn left |
| Fist | Turn right |
| Open palm | Stop |

## How to run
1. `npm install`
2. `node server/index.js`
3. In a second terminal: `npm run dev`
4. Open http://localhost:5173

## Security tests
| Test | Result |
| --- | --- |
| SQL injection at login | Blocked |
| Script injection in chat | Shown as plain text |
| Repeated wrong passwords | Rate limited |
| Wrong chat passphrase | Cannot decrypt |
| npm audit | 0 vulnerabilities |

## Limitations
The passphrase must be shared safely, and users must trust the server to deliver unaltered page code.

## Demo
https://github.com/user-attachments/assets/75131a97-a065-4341-9dbd-9b26150be604


