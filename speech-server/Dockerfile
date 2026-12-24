FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
# The models are part of the image (about 1.5 GB), so starting never waits for a download.
COPY models.py .
RUN python models.py /models
COPY audio.py stt.py tts.py server.py ./
ENV MODELS=/models HOST=0.0.0.0 PYTHONDONTWRITEBYTECODE=1
USER nobody
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s CMD ["python", "-c", "import os, urllib.request as u; u.urlopen(u.Request('http://127.0.0.1:8000/health', headers={'Authorization': 'Bearer ' + os.environ['SPEECH_KEY']}), timeout=4)"]
CMD ["python", "server.py"]
