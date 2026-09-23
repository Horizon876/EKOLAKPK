import fs from 'fs';
import readline from 'readline';

async function extractList() {
  const fileStream = fs.createReadStream('C:\\Users\\szyme\\.gemini\\antigravity-ide\\brain\\907a2009-3be1-419a-ae3f-e9a29b08cbfe\\.system_generated\\logs\\transcript_full.jsonl');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let latestMessage = '';
  for await (const line of rl) {
    if (line.trim()) {
      const parsed = JSON.parse(line);
      if (parsed.type === 'USER_INPUT' && typeof parsed.content === 'string' && parsed.content.includes('Usuń wszystkie obecne farby i wgraj te:')) {
        latestMessage = parsed.content;
      }
    }
  }

  if (latestMessage) {
    fs.writeFileSync('d:\\ekolakpk\\paints_list.txt', latestMessage);
    console.log('Successfully extracted full list to d:\\ekolakpk\\paints_list.txt');
  } else {
    console.log('Could not find the message.');
  }
}

extractList().catch(console.error);
