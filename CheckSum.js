
function calculateChecksum(data) {
    let sum = 0;

    // Add 16-bit words
    for (let i = 0; i < data.length; i += 2) {
        let word = data[i] << 8;

        if (i + 1 < data.length) {
            word |= data[i + 1];
        }

        sum += word;

        // Handle carry
        sum = (sum & 0xFFFF) + (sum >>> 16);
    }

    // One's complement
    return (~sum) & 0xFFFF;
}

// Sender
function sender(data) {
    let checksum = calculateChecksum(data);

    console.log("\n--- SENDER ---");
    console.log("Original Data:", data);
    console.log("Checksum:", checksum.toString(16));

    return [...data, checksum >> 8, checksum & 0xFF];
}

// Receiver
function receiver(received) {
    let result = calculateChecksum(received);

    console.log("\n--- RECEIVER ---");
    console.log("Received Data:", received);
    console.log("Checksum Result:", result);

    if (result === 0) {
        console.log("Data is CORRECT");
    } else {
        console.log("Data is CORRUPTED");
    }
}

// Main
let data = [10, 20, 30, 40];

let transmitted = sender(data);

receiver(transmitted);

// Test error
let corrupted = [...transmitted];
corrupted[0] ^= 1;

receiver(corrupted);
