const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const sourcePath = join(__dirname, "entry.png");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.png");

const MAX_BYTES = 1024 * 1024;
const MAX_DIMENSION = 1024;

function fail(message) {
  throw new Error(message);
}

function jpegDimensions(bytes) {
  let offset = 2;
  while (offset + 4 <= bytes.length) {
    if (bytes[offset] !== 0xff) {
      fail("Malformed JPEG: expected a marker");
    }
    let marker = bytes[offset + 1];
    while (marker === 0xff) {
      offset += 1;
      marker = bytes[offset + 1];
    }
    if (marker === 0xd9) {
      break;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      offset += 2;
      continue;
    }
    const segmentLength = bytes.readUInt16BE(offset + 2);
    if (segmentLength < 2 || offset + 2 + segmentLength > bytes.length) {
      fail("Malformed JPEG: bad segment length");
    }
    const isStartOfFrame =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isStartOfFrame) {
      return {
        height: bytes.readUInt16BE(offset + 5),
        width: bytes.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + segmentLength;
  }
  fail("Malformed JPEG: no frame header found");
}

function pngDimensions(bytes) {
  if (bytes.length < 24) {
    fail("Malformed PNG: file is too short");
  }
  const iendType = bytes.toString("ascii", bytes.length - 8, bytes.length - 4);
  if (iendType !== "IEND") {
    fail("Malformed PNG: missing IEND chunk");
  }
  return {
    width: bytes.readUInt32BE(16),
    height: bytes.readUInt32BE(20),
  };
}

function validateImage(bytes) {
  if (bytes.length === 0) {
    fail("entry.png is empty");
  }
  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
  }

  let dimensions;
  const isJpeg =
    bytes.length >= 4 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff &&
    bytes[bytes.length - 2] === 0xff &&
    bytes[bytes.length - 1] === 0xd9;
  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng =
    bytes.length >= pngSignature.length &&
    pngSignature.every((value, index) => bytes[index] === value);

  if (isJpeg) {
    dimensions = jpegDimensions(bytes);
  } else if (isPng) {
    dimensions = pngDimensions(bytes);
  } else {
    fail("entry.png must contain complete JPEG or PNG bytes");
  }

  if (
    dimensions.width <= 0 ||
    dimensions.height <= 0 ||
    dimensions.width > MAX_DIMENSION ||
    dimensions.height > MAX_DIMENSION
  ) {
    fail(
      `entry.png is ${dimensions.width}x${dimensions.height}, outside the 1024x1024 limit`,
    );
  }
  return dimensions;
}

const imageBytes = readFileSync(sourcePath);
const dimensions = validateImage(imageBytes);

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, imageBytes);

const writtenBytes = readFileSync(outputPath);
validateImage(writtenBytes);
if (writtenBytes.length !== imageBytes.length || Buffer.compare(writtenBytes, imageBytes) !== 0) {
  fail("Written output does not match the source image byte for byte");
}

console.log(
  `Wrote ${outputPath} (${dimensions.width}x${dimensions.height}, ${imageBytes.length} bytes)`,
);
