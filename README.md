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

## Screenshots
### Encrypted Chat
<img width="732" height="682" alt="Screenshot 2026-12-24 121547" src="https://github.com/user-attachments/assets/068e2ed9-c800-4f90-86b8-16bf854a32f7" />

<img width="600" height="551" alt="Screenshot 2026-12-24 121558" src="https://github.com/user-attachments/assets/088f7424-b20c-46af-b667-2326cb7e2112" />

### What Server Sees
<img width="296" height="395" alt="Screenshot 2026-12-24 121926" src="https://github.com/user-attachments/assets/b2865fe8-00c8-4200-8aa6-d1e0f3efe7b7" />

### Wrong passphrase
<img width="407" height="257" alt="Screenshot 2026-12-24 123147" src="https://github.com/user-attachments/assets/de76d511-19d2-4f7e-97bc-6a59ab98c106" />

### Login rate Limiting
<img width="588" height="398" alt="Screenshot 2026-12-24 173330" src="https://github.com/user-attachments/assets/69e51ab2-0b7f-4645-af02-939ce005480e" />


### Dependency Audit
<img width="361" height="247" alt="Screenshot 2026-12-24 123521" src="https://github.com/user-attachments/assets/b9a02e2a-bf61-4664-873f-1863c32fe771" />






