const CHANNEL_NAME = "washvia-admin-data";

export function notifyAdminDataChanged(changes) {
  if (typeof BroadcastChannel === "undefined") return;

  const channel = new BroadcastChannel(CHANNEL_NAME);
  channel.postMessage({ type: "admin-data-changed", changes });
  channel.close();
}

export function subscribeToAdminDataChanges(onChange) {
  if (typeof BroadcastChannel === "undefined") return () => {};

  const channel = new BroadcastChannel(CHANNEL_NAME);
  const handleMessage = (event) => {
    if (event.data?.type === "admin-data-changed") {
      onChange(event.data.changes);
    }
  };

  channel.addEventListener("message", handleMessage);
  return () => {
    channel.removeEventListener("message", handleMessage);
    channel.close();
  };
}
