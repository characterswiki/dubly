(() => {
  const $ = (id) => document.getElementById(id);
  const input = $('videoFile');
  const drop = $('dropZone');
  const preview = $('videoPreview');
  const fileName = $('fileName');
  const button = $('dubButton');
  const status = $('statusBox');
  let selectedFile = null;
  let previewUrl = null;

  function showStatus(message, type = 'ok') {
    status.hidden = false;
    status.className = `status-box${type === 'error' ? ' error' : ''}`;
    status.textContent = message;
  }

  function acceptFile(file) {
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      showStatus('Please select a video file (MP4, WebM, MOV or another browser-supported video format).', 'error');
      return;
    }
    selectedFile = file;
    fileName.textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    preview.hidden = false;
    $('videoUrl').value = '';
    status.hidden = true;
  }

  input.addEventListener('change', () => acceptFile(input.files && input.files[0]));
  ['dragenter', 'dragover'].forEach((eventName) => drop.addEventListener(eventName, (event) => {
    event.preventDefault(); drop.classList.add('dragging');
  }));
  ['dragleave', 'drop'].forEach((eventName) => drop.addEventListener(eventName, (event) => {
    event.preventDefault(); drop.classList.remove('dragging');
  }));
  drop.addEventListener('drop', (event) => acceptFile(event.dataTransfer && event.dataTransfer.files[0]));
  $('videoUrl').addEventListener('input', () => {
    if ($('videoUrl').value.trim()) {
      selectedFile = null;
      input.value = '';
      fileName.textContent = 'Using video link';
      preview.pause(); preview.removeAttribute('src'); preview.load(); preview.hidden = true;
      if (previewUrl) { URL.revokeObjectURL(previewUrl); previewUrl = null; }
    }
  });

  button.addEventListener('click', async () => {
    const videoUrl = $('videoUrl').value.trim();
    const endpoint = window.DUBLY_CONFIG && window.DUBLY_CONFIG.DUB_API_URL;
    if (!selectedFile && !videoUrl) {
      showStatus('Add a video file or paste a video URL first.', 'error');
      return;
    }
    if (videoUrl && !/^https:\/\//i.test(videoUrl)) {
      showStatus('Please use a secure link starting with https://.', 'error');
      return;
    }
    if (!endpoint) {
      showStatus('Your website is ready, but video dubbing is not connected yet. Hosting this page is free; actual AI transcription, translation and voice generation need a separate processing service. Add its HTTPS endpoint in config.js to enable this button.');
      return;
    }

    const options = {
      sourceLanguage: $('sourceLanguage').value,
      targetLanguage: $('targetLanguage').value,
      voice: $('voice').value,
      outputFormat: $('outputFormat').value
    };
    button.disabled = true;
    button.innerHTML = 'Sending request… <span>↗</span>';
    showStatus('Sending your video to the connected dubbing service…');
    try {
      let response;
      if (selectedFile) {
        const body = new FormData();
        body.append('video', selectedFile);
        Object.entries(options).forEach(([key, value]) => body.append(key, value));
        response = await fetch(endpoint, { method: 'POST', body });
      } else {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ videoUrl, ...options })
        });
      }
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || data.message || `Request failed (${response.status})`);
      showStatus(data.message || 'Your dubbing request was accepted by the connected service. Check its dashboard or job status for the result.');
    } catch (error) {
      showStatus(error.message || 'Could not contact the dubbing service. Check your endpoint and try again.', 'error');
    } finally {
      button.disabled = false;
      button.innerHTML = 'Start dubbing <span>→</span>';
    }
  });
})();
