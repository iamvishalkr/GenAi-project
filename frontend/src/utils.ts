import FingerprintJS from "@fingerprintjs/fingerprintjs";

export const getUserFinferPrintId = async () => {
  const fp = await FingerprintJS.load();
  const result = await fp.get();
  const visitorId = result.visitorId;
  return visitorId;
};
