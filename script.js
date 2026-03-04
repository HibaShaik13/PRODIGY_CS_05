let capturing = false;
let packetInterval;
let packetCount = 0;
let tcpCount = 0;
let udpCount = 0;
let httpCount = 0;
let reportData = "";

function randomIP() {
    return `${rand(1,255)}.${rand(0,255)}.${rand(0,255)}.${rand(1,255)}`;
}

function rand(min,max){
    return Math.floor(Math.random()*(max-min+1))+min;
}

function randomProtocol() {
    const protocols = ["TCP", "UDP", "HTTP"];
    return protocols[rand(0,2)];
}

function randomPayload() {
    const payloads = [
        "GET /index.html",
        "POST /login",
        "Encrypted Data",
        "DNS Query",
        "File Transfer"
    ];
    return payloads[rand(0,4)];
}

function startCapture() {
    capturing = true;

    packetInterval = setInterval(() => {
        if (!capturing) return;

        let protocol = randomProtocol();
        let source = randomIP();
        let dest = randomIP();
        let port = rand(20, 8080);
        let payload = randomPayload();
        let time = new Date().toLocaleTimeString();

        packetCount++;
        if (protocol === "TCP") tcpCount++;
        if (protocol === "UDP") udpCount++;
        if (protocol === "HTTP") httpCount++;

        document.getElementById("packetCount").innerText = packetCount;
        document.getElementById("tcpCount").innerText = tcpCount;
        document.getElementById("udpCount").innerText = udpCount;
        document.getElementById("httpCount").innerText = httpCount;

        let row = `
        <tr>
            <td>${time}</td>
            <td>${source}</td>
            <td>${dest}</td>
            <td>${protocol}</td>
            <td>${port}</td>
            <td>${payload}</td>
        </tr>
        `;

        document.getElementById("packetTable").innerHTML += row;

        reportData += `${time} | ${source} → ${dest} | ${protocol} | Port:${port} | ${payload}\n`;

    }, 1000);
}

function stopCapture() {
    capturing = false;
    clearInterval(packetInterval);
}

function downloadReport() {
    let blob = new Blob([reportData], { type: "text/plain" });
    let link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "NetScope_Packet_Report.txt";
    link.click();
}