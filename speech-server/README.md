# Speech server

Speech to text and text to speech with open models, on your own VPS. It costs
the same every month however much learners speak.

- **Listening:** recorded answers are written down word for word, mistakes
  included (Cohere Transcribe 2.0 Nano).
- **Speaking:** lines we have no recording of (AI replies, translations,
  names) are read out in each character's pitch (Piper voices).

The app uses it when `SPEECH_SERVER_URL` and `SPEECH_SERVER_KEY` are set. If it
is busy or down, Gemini listens and the browser's voice speaks. Course
recordings and the browser's own free speech recognition are used as before.

## Set it up

1. **Rent a VPS** with Ubuntu 24.04, at least 2 cores and 4 GB of memory
   (4 cores is better) and 20 GB of disk. Pick a location near your Vercel
   functions: Washington, D.C. unless you changed it.
2. **Point an address at it:** at your domain's DNS, add an `A` record such as
   `speech.example.com` with the VPS's IP address.
3. **Copy this folder there**, from the project folder on your computer:

   ```bash
   scp -r speech-server root@YOUR_VPS_IP:/opt/
   ```

4. **On the VPS**, install Docker and fill in the settings:

   ```bash
   curl -fsSL https://get.docker.com | sh
   cd /opt/speech-server
   cp .env.example .env
   openssl rand -hex 32     # a new key: copy it into .env
   nano .env                # set DOMAIN and SPEECH_KEY
   ```

5. **Start it.** The first time downloads about 2 GB, so give it a few minutes.
   It starts again by itself after a reboot.

   ```bash
   docker compose up -d --build
   ```

6. **Check it** from your computer. Put the address and key in `.env.local` (or
   `.env`), then run `npm run speech:check`: it speaks and listens in every
   language.

   ```
   SPEECH_SERVER_URL=https://speech.example.com
   SPEECH_SERVER_KEY=the key from step 4
   ```

7. **Switch it on:** add the same two variables in Vercel (Settings →
   Environment Variables) and redeploy. The privacy policy and the voice
   credits on the terms page change by themselves; name your hosting company in
   the policy (`src/app/(screens)/privacy/page.tsx`).

## Look after it

| To | Run in `/opt/speech-server` |
| --- | --- |
| see if it's healthy | `docker compose ps` |
| read its log | `docker compose logs --tail 50 speech` |
| see its memory use | `docker stats --no-stream` |
| update it | copy the folder again, then `docker compose up -d --build` |
| change the key | edit `.env`, `docker compose up -d`, then change it in Vercel |

The admin console shows whether it answers (Settings → Services), warns when it
is down (Alerts), and lists its calls, speed and failures (AI, choose "Speech
to text" or "Text to speech"). Many "busy" failures mean it needs more cores.

## Good to know

- **Memory:** about 1.1 GB for listening plus about 150 MB per voice. Spanish
  and French load at the start (`WARM` in `.env`), others when first used.
- **Privacy:** recordings and text are never written to disk or to the log. ONNX
  Runtime, which runs the models, reports its use to Microsoft unless told not
  to; the server tells it not to, and a test checks that.
- **Not every language is equally good.** Spanish, French, Italian, German,
  English, Brazilian Portuguese and Japanese were understood almost perfectly
  when the server listened to its own voices. European Portuguese was not
  (about 80% of words): test it well before a course uses it. Brazilian
  Portuguese only has a man's voice, raised for Maya, Momo and Sunny.
- **A Japanese course needs more than this server:** the app's scoring only
  compares the letters a to z (`norm` in `src/lib/textNorm.ts`).
- **Small mistakes can slip through.** Like other speech recognition it
  sometimes "repairs" grammar: "yo quiere" can come back as "yo quiero".
- **Without Docker,** for development: Python 3.12, `pip install -r
  requirements.txt`, `python models.py`, then `SPEECH_KEY=... python server.py`.
  `python -m unittest` runs the tests.

## Licenses and credits

All of it may be used commercially. Voices marked CC BY need credit: the terms
page gives it for Spanish and French. Add a line there with each new course.

| Part | License | Made from |
| --- | --- | --- |
| Cohere Transcribe 2.0 Nano | Apache 2.0 | |
| Spanish voice (sharvard) | CC BY 3.0 | [Sharvard Corpus](https://doi.org/10.7488/ds/75), V. Aubanel, M. L. Garcia Lecumberri, M. Cooke. License as [registered](https://api.datacite.org/dois/10.7488/ds/75) by the University of Edinburgh; the authors' [own copy](https://zenodo.org/records/3547446) is CC BY 4.0 |
| French voice (siwis) | CC BY 4.0 | [SIWIS French Speech Synthesis Database](https://doi.org/10.7488/ds/1705), J. Yamagishi, P.-E. Honnet, P. Garner, A. Lazaridis |
| Italian (paola), German (kerstin), European Portuguese (tugão) | CC0 | |
| All five above were trained on top of | CC BY 4.0 | [Hi-Fi Multi-Speaker English TTS Dataset](https://www.openslr.org/109/), E. Bakhturina, V. Lavrukhin, B. Ginsburg, Y. Zhang |
| Brazilian Portuguese (cadu), Japanese (kokoro) | CC0 | |
| English (ljspeech) | public domain | |
| Piper, the program | GPL 3.0 | [OHF-Voice/piper1-gpl](https://github.com/OHF-Voice/piper1-gpl). Running it on your own server is fine; if you give this server's code or image to others, that has to be under the GPL too |
