const fs = require('fs');
const path = require('path');
const readline = require('readline');

async function searchLogs() {
  const logFile = 'C:\\Users\\HP\\.gemini\\antigravity\\brain\\5024ee78-84c2-4fc5-91c2-d94f27dea256\\.system_generated\\logs\\transcript.jsonl';
  
  if (!fs.existsSync(logFile)) {
    console.error("Log file does not exist at:", logFile);
    return;
  }

  const fileStream = fs.createReadStream(logFile);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  const queries = ['password', 'database_url', 'direct_url', 'migration', 'pg', 'sql'];
  let lineNumber = 0;

  for await (const line of rl) {
    lineNumber++;
    const lowerLine = line.toLowerCase();
    for (const q of queries) {
      if (lowerLine.includes(q)) {
        // Output a snippet of matching line
        try {
          const parsed = JSON.parse(line);
          const textContent = parsed.content || '';
          if (textContent.includes(q) || JSON.stringify(parsed.tool_calls || {}).includes(q)) {
            console.log(`Line ${lineNumber} Match for "${q}":`);
            console.log(`- Type: ${parsed.type}, Source: ${parsed.source}, Status: ${parsed.status}`);
            console.log(`- Content Snippet: ${textContent.substring(0, 300)}...`);
            if (parsed.tool_calls) {
              console.log(`- Tool Calls: ${JSON.stringify(parsed.tool_calls).substring(0, 300)}...`);
            }
            console.log("----------------------------------------");
          }
        } catch (e) {
          // If not perfect JSON
          if (line.includes(q)) {
            console.log(`Line ${lineNumber} Row Match for "${q}": ${line.substring(0, 300)}...`);
            console.log("----------------------------------------");
          }
        }
        break; // Match found, next line
      }
    }
  }
}

searchLogs();
