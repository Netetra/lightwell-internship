const protocol = "(https?://)";
const domain = "(([_a-zA-Z0-9]([-_a-zA-Z0-9]*[_a-zA-Z0-9])?\\.)+([a-zA-Z]{2,}))";
const ip = "((\\d{1,3}\\.){3}\\d{1,3})";
const port = "(:\\d+)";
const path = "((/[-\\*\\.\\+\\?=;_#%&a-zA-Z0-9]+)*/?)";
const pattern = `^${protocol}(${domain}|${ip})${port}?${path}\$`;
const regexp = new RegExp(pattern);
const url = "https://www.google.com/?zx=1757402145678&no_sw_cr=1";

console.log(regexp.test(url));
