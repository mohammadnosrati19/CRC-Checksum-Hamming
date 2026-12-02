
function calculateCRC(data, generator) {
    let bits = (data + "0".repeat(generator.length - 1)).split("");

    for (let i = 0; i < data.length; i++) {
        if (bits[i] === "1") {
            for (let j = 0; j < generator.length; j++) {
                bits[i + j] =
                    bits[i + j] === generator[j] ? "0" : "1";
            }
        }
    }

    return bits.slice(data.length).join("");
}

// Sender
function sender(data, generator) {
    let crc = calculateCRC(data, generator);
    let transmitted = data + crc;

    console.log("\n--- SENDER ---");
    console.log("Original Data:", data);
    console.log("Generator:", generator);
    console.log("CRC:", crc);
    console.log("Transmitted Data:", transmitted);

    return transmitted;
}

// Receiver
function receiver(received, generator) {
    let remainder = calculateCRC(received, generator);

    console.log("\n--- RECEIVER ---");
    console.log("Received Data:", received);
    console.log("Remainder:", remainder);

    if (/^0+$/.test(remainder)) {
        console.log("Data is CORRECT");
    } else {
        console.log("Data is CORRUPTED");
    }
}

// Main
let data = "1101011011";
let generator = "10011";

let transmitted = sender(data, generator);

receiver(transmitted, generator);

// Test error
let corrupted = transmitted.split("");
corrupted[2] = corrupted[2] === "0" ? "1" : "0";

receiver(corrupted.join(""), generator);
