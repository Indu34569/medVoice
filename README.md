# MedVoice — Medicine Clarity Bridge

A free, voice-first medicine discovery prototype for India.

## Run locally
Open a terminal in this folder and run:
python3 -m http.server 3000

Then visit http://localhost:3000

## Run with Docker
docker compose up --build

Then visit http://localhost:3000

## Features
- Voice search using browser SpeechRecognition when supported
- Typed search fallback
- English, Hindi, Kannada, Tamil and Telugu interface labels
- Medicine Match Passport: ingredient, strength and dosage form
- Browser read-aloud using SpeechSynthesis
- Customer and Pharmacist demo modes
- Local sample catalogue; no API keys required

## Important
This is an educational demonstration using sample data, not a medical service.
It does not connect to live pharmacy stock or supplier systems.
Voice recognition availability depends on browser and device support.
