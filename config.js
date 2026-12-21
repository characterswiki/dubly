/*
  Optional API connection.
  Keep this empty for a free static website preview.
  When you have your own dubbing backend, set its public HTTPS endpoint here.
  Expected contract:
    POST <DUB_API_URL>
    file upload: multipart/form-data fields video, sourceLanguage,
      targetLanguage, voice, outputFormat
    URL input: application/json with videoUrl and the same options
  The API should return JSON such as { "message": "Job accepted" }.
  Never put private API keys or provider secrets in this file.
*/
window.DUBLY_CONFIG = {
  DUB_API_URL: ""
};
