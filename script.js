const viewer = document.querySelector('#viewer');
const resetButton = document.querySelector('#resetView');
const notice = document.querySelector('#notice');

resetButton?.addEventListener('click', () => {
  viewer.cameraOrbit = '45deg 70deg auto';
  viewer.cameraTarget = 'auto auto auto';
  viewer.fieldOfView = '30deg';
  viewer.jumpCameraToGoal();
});

viewer?.addEventListener('load', () => {
  notice?.classList.remove('error');
});

viewer?.addEventListener('error', (event) => {
  console.error('Falha ao carregar o modelo:', event);
  if (notice) {
    notice.classList.add('error');
    notice.innerHTML = '<strong>Falha ao carregar:</strong> confirme se o arquivo <code>base-kapta.glb</code> está na mesma pasta do <code>index.html</code>.';
  }
});
