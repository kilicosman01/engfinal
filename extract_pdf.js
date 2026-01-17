const fs = require('fs');
const path = require('path');
const pdfLib = require('pdf-parse');

async function extractTextFromPDFs() {
    console.log('Type of pdfLib:', typeof pdfLib);
    // console.log('Keys of pdfLib:', Object.keys(pdfLib)); // Might be huge if it's a module

    // In some environments, it might be pdfLib.default
    const pdf = (typeof pdfLib === 'function') ? pdfLib : pdfLib.default;

    if (typeof pdf !== 'function') {
        console.error('Could not find pdf function in pdf-parse export');
        console.log('Export is:', pdfLib);
        return;
    }

    const dir = __dirname;
    const files = fs.readdirSync(dir);
    const pdfFiles = files.filter(file => file.toLowerCase().endsWith('.pdf'));

    pdfFiles.sort((a, b) => {
        const numA = parseInt(a.match(/Week\s*-\s*(\d+)/i)?.[1] || '0');
        const numB = parseInt(b.match(/Week\s*-\s*(\d+)/i)?.[1] || '0');
        return numA - numB;
    });

    console.log(`Found ${pdfFiles.length} PDF files.`);

    const extractedData = [];

    for (const file of pdfFiles) {
        console.log(`Processing ${file}...`);
        const filePath = path.join(dir, file);
        const dataBuffer = fs.readFileSync(filePath);

        try {
            const data = await pdf(dataBuffer);
            extractedData.push({
                week: file.match(/Week\s*-\s*(\d+)/i)?.[1] || 'Unknown',
                filename: file,
                text: data.text
            });
            console.log(`Extracted ${data.text.length} characters from ${file}`);
        } catch (error) {
            console.error(`Error processing ${file}:`, error);
        }
    }

    fs.writeFileSync(path.join(dir, 'extracted_content.json'), JSON.stringify(extractedData, null, 2));
    console.log('Extraction complete. Saved to extracted_content.json');
}

extractTextFromPDFs();
