import { FilesetResolver, GestureRecognizer } from '@mediapipe/tasks-vision';

export async function startGestures(onGesture) {
  const files = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm');
  const recognizer = await GestureRecognizer.createFromOptions(files, {
    baseOptions: { modelAssetPath: '/gesture_recognizer.task' },
    runningMode: 'VIDEO'
  });
  const video = document.createElement('video');
  video.srcObject = await navigator.mediaDevices.getUserMedia({ video: true });
  await video.play();
  video.style.cssText = 'position:fixed;right:10px;bottom:10px;width:200px';
  document.body.appendChild(video);

  function loop() {
    const result = recognizer.recognizeForVideo(video, performance.now());
    onGesture(result.gestures[0]?.[0]?.categoryName ?? 'None');
    requestAnimationFrame(loop);
  }
  loop();
}
