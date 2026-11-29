document.getElementById("btn").addEventListener("click", async () => {
  const out = document.getElementById("out");
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const { peerSubmissionId } = await chrome.storage.local.get("peerSubmissionId");

  if (!peerSubmissionId) {
    out.textContent = "No ID captured yet. Reload the assignment page and try again.";
    return;
  }
  const m = tab.url.match(
    /^(https:\/\/www\.coursera\.org\/learn\/[^/]+\/peer\/[^/]+\/[^/?#]+)/
  );
  if (!m) {
    out.textContent = "Open the assignment page first.";
    return;
  }
  const link = `${m[1]}/review/${peerSubmissionId.split("~").pop()}`;
  await navigator.clipboard.writeText(link);
  out.textContent = "Copied: " + link;
});