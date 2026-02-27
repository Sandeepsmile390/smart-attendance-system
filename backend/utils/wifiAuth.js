module.exports.isOnCampusWifi = (deviceIp) => {
  // Your real Wi-Fi subnet
  return deviceIp.startsWith("10.252.171.");
};