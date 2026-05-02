const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = 3000;

// ambil IP lokal
function getLocalIP() {
	const interfaces = os.networkInterfaces();
	for (let name in interfaces) {
		for (let iface of interfaces[name]) {
			if (iface.family === "IPv4" && !iface.internal) {
				return iface.address;
			}
		}
	}
	return "localhost";
}

const ip = getLocalIP();

// arahkan ke folder App (frontend kamu)
app.use(express.static(path.join(__dirname, "App")));

app.listen(PORT, "0.0.0.0", () => {
	console.log("\n=== SERVER BERJALAN ===");
	console.log(`BUKA DI BROWSER: http://${ip}:${PORT}`);
	console.log("=======================\n");
});