import os from 'node:os';

// Lets other devices on your network use the dev server by this PC's IP address.
const lan = Object.values(os.networkInterfaces()).flat()
  .filter((a) => a && a.family === 'IPv4' && !a.internal).map((a) => a.address);

export default { allowedDevOrigins: lan };
