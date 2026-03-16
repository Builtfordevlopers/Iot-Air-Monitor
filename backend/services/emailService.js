function sendEmailAlert(data) {
  console.log('ALERT: Dust level dangerous!', data.dust);
  // Email disabled for now
}

module.exports = { sendEmailAlert };