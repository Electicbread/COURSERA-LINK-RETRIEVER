chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const id = new URL(details.url).searchParams.get("peerSubmissionId");
    if (id) chrome.storage.local.set({ peerSubmissionId: id });
  },
  { urls: ["https://www.coursera.org/api/onDemandPeerComments.v1/*"] }
);