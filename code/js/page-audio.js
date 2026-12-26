// Start page music and retry after browser autoplay restrictions.
const pageAudio = document.getElementById('page-audio');

// Attempt to play the audio immediately, and if it fails due to autoplay restrictions, set up event listeners to retry on user interaction.
if (pageAudio) {
  const startAudio = async () => {
    try {
      await pageAudio.play();
      document.removeEventListener('pointerdown', startAudio);
      document.removeEventListener('keydown', startAudio);
    } catch (error) {
      if (error.name !== 'NotAllowedError') {
        console.error('Unable to play page audio.', error);
      }
    }
  };

  
  startAudio();
  document.addEventListener('pointerdown', startAudio);
  document.addEventListener('keydown', startAudio);
}
