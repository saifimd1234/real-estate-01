/**
 * Script to download images from Figma
 * Run with: node scripts/download-figma-images.js
 * 
 * Note: This requires a Figma API token. Set it as an environment variable:
 * FIGMA_ACCESS_TOKEN=your_token_here
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const FIGMA_FILE_KEY = 'QDXR7SCrY0pp0PCoLVYHOd';
const FIGMA_ACCESS_TOKEN = process.env.FIGMA_ACCESS_TOKEN;

if (!FIGMA_ACCESS_TOKEN) {
  console.error('Error: FIGMA_ACCESS_TOKEN environment variable is not set.');
  console.error('Please set it with: export FIGMA_ACCESS_TOKEN=your_token_here');
  process.exit(1);
}

const imagesDir = path.join(__dirname, '..', 'public', 'images');

// Ensure directory exists
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

// Image mappings: nodeId -> { fileName, imageRef }
const imagesToDownload = [
  {
    nodeId: '75:544',
    fileName: 'property-1.png',
    imageRef: '597f545bcb329f29999c8c335bec608731f34db8'
  },
  {
    nodeId: '87:1250',
    fileName: 'property-2.png',
    imageRef: 'a2b4e0260c692d688fb8fd238642558f0aee6697'
  },
  {
    nodeId: '87:1276',
    fileName: 'property-3.png',
    imageRef: '788f8cf7af7e05c7ae4a90ebd4dcf750b626e1f4'
  },
  {
    nodeId: '75:886',
    fileName: 'avatar-1.png',
    imageRef: '1dda9e286768bcc08f8c496bce3bb27566805e08'
  },
  {
    nodeId: '75:926',
    fileName: 'avatar-2.png',
    imageRef: '5f5676c1845a6997318911013f36a692735c3ad1'
  },
  {
    nodeId: '75:906',
    fileName: 'avatar-3.png',
    imageRef: 'd75502f71b1b8c139adf2f732b1fe5a854a8e672'
  },
  {
    nodeId: '121:1828',
    fileName: 'hero-image.png',
    imageRef: '4cac57dce13185e5e5e6946611ce05ec70271908'
  }
];

function downloadImage(imageRef, fileName) {
  return new Promise((resolve, reject) => {
    const url = `https://www.figma.com/file/${FIGMA_FILE_KEY}/image/${imageRef}`;
    const filePath = path.join(imagesDir, fileName);
    
    console.log(`Downloading ${fileName}...`);
    
    const file = fs.createWriteStream(filePath);
    
    https.get(url, {
      headers: {
        'X-Figma-Token': FIGMA_ACCESS_TOKEN
      }
    }, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Follow redirect
        https.get(response.headers.location, (redirectResponse) => {
          redirectResponse.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log(`✓ Downloaded ${fileName}`);
            resolve();
          });
        }).on('error', reject);
      } else if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✓ Downloaded ${fileName}`);
          resolve();
        });
      } else {
        reject(new Error(`Failed to download ${fileName}: ${response.statusCode} ${response.statusMessage}`));
      }
    }).on('error', reject);
  });
}

async function downloadAllImages() {
  console.log('Starting image download...\n');
  
  for (const image of imagesToDownload) {
    try {
      await downloadImage(image.imageRef, image.fileName);
      // Add a small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error(`Error downloading ${image.fileName}:`, error.message);
    }
  }
  
  console.log('\n✓ All images downloaded!');
}

downloadAllImages().catch(console.error);
