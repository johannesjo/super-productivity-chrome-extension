export class IdleHandler {
  constructor(detectionIntervalInSeconds, onIdle) {
    let idleSince = null;
    const intervalInMs = detectionIntervalInSeconds * 1000;

    // Track state changes via events and timestamps instead of relying on
    // every poll reporting "idle" (Firefox does not do that reliably)
    const setState = (idleState) => {
      if (idleState === 'active') {
        idleSince = null;
      } else if (idleSince === null) {
        idleSince = Date.now() - intervalInMs;
      }
    };

    chrome.idle.setDetectionInterval(detectionIntervalInSeconds);
    chrome.idle.onStateChanged.addListener(setState);

    setInterval(() => {
      chrome.idle.queryState(detectionIntervalInSeconds, (idleState) => {
        console.log('SPEX:idleState', idleState);
        setState(idleState);
        if (idleSince !== null) {
          onIdle(Date.now() - idleSince);
        }
      });
    }, intervalInMs);
  }
}
