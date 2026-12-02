
function encode(data) {
    let b = Array(8).fill(0);

    // Data bits
    b[3] = Number(data[0]);
    b[5] = Number(data[1]);
    b[6] = Number(data[2]);
    b[7] = Number(data[3]);

    // Calculate parity bits
    b[1] = b[3] ^ b[5] ^ b[7];
    b[2] = b[3] ^ b[6] ^ b[7];
    b[4] = b[5] ^ b[6] ^ b[7];

    return b.slice(1);
}

// Receiver
function decode(received) {
    let b = [0, ...received];

    let s1 = b[1] ^ b[3] ^ b[5] ^ b[7];
    let s2 = b[2] ^ b[3] ^ b[6] ^ b[7];
    let s4 = b[4] ^ b[5] ^ b[6] ^ b[7];

    let errorPosition = s1 + (s2 * 2) + (s4 * 4);

    console.log("\n--- RECEIVER ---");
    console.log("Received Data:", received.join(""));
    console.log("Error Position:", errorPosition);

    if (errorPosition !== 0) {
        b[errorPosition] ^= 1;
        console.log("Error Corrected!");
    } else {
        console.log("No Error Detected!");
    }

    let corrected = b.slice(1);

    console.log("Corrected Code:", corrected.join(""));
    console.log("Original Data:",
        [b[3], b[5], b[6], b[7]].join(""));
}

// Main
let data = "1011";

// Sender
let encoded = encode(data);

console.log("--- SENDER ---");
console.log("Original Data:", data);
console.log("Encoded Data:", encoded.join(""));

// Introduce one-bit error
let received = [...encoded];
received[5] ^= 1;

console.log("\nData with Error:", received.join(""));

// Receiver
decode(received);
