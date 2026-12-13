#!/usr/bin/env node
// Prints the full prompt for one task and agent name.
// Usage: node ai/eval-pack/prompt.mjs <task-id> <agent-name> [--chat]
//        node ai/eval-pack/prompt.mjs <any-name> <agent-name> --brief "any request in plain words" [--chat]
// --brief: free-form request. <any-name> becomes the folder name; it is graded without per-need expectations.
// --chat: for chat UIs that cannot read or write files (Qwen, ChatGPT, Gemini…); the guidelines file is attached instead.
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const bi = argv.indexOf('--brief');
const freeBrief = bi >= 0 ? argv[bi + 1] : null;
if (bi >= 0) argv.splice(bi, 2);
const args = argv.filter((a) => a !== '--chat');
const chat = process.argv.includes('--chat');
const [taskId, agent] = args;
const { tasks } = JSON.parse(readFileSync(join(HERE, 'tasks.json'), 'utf8'));
const task = freeBrief ? { id: taskId, brief: freeBrief } : tasks.find((t) => t.id === taskId);
if (!task || !agent) {
  console.error(`Usage: prompt.mjs <task-id> <agent-name> [--chat]  |  prompt.mjs <name> <agent-name> --brief "..." [--chat]\nTasks: ${tasks.map((t) => t.id).join(', ')}`);
  process.exit(2);
}
const { questions } = JSON.parse(readFileSync(join(HERE, 'read-check.json'), 'utf8'));
mkdirSync(join(HERE, 'runs', agent, task.id), { recursive: true });
process.stdout.write(
  readFileSync(join(HERE, chat ? 'agent-prompt-chat.md' : 'agent-prompt.md'), 'utf8')
    .replaceAll('{{TASK_ID}}', task.id)
    .replaceAll('{{AGENT}}', agent)
    .replace('{{BRIEF}}', task.brief)
    .replace('{{QUESTIONS}}', questions.map((q) => `- ${q.id}: ${q.q}`).join('\n')),
);
