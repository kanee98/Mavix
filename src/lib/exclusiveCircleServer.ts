import fs from 'node:fs/promises';
import path from 'node:path';
import {
  ComputedEventDetails,
  computeEventDetails,
  DEFAULT_EVENT_CONFIG,
  ExclusiveCircleEventConfig,
  sanitizeEventConfig,
} from './exclusiveCircle';

const DATA_DIR = path.join(process.cwd(), 'data');
const CONFIG_FILE_PATH = path.join(DATA_DIR, 'exclusive-circle-config.json');

export function getAdminPasscode(): string {
  const envKey = process.env.EXCLUSIVE_CIRCLE_ADMIN_KEY?.trim();
  return envKey && envKey.length > 0 ? envKey : 'mavix2026';
}

export async function getStoredEventConfig(): Promise<ExclusiveCircleEventConfig> {
  try {
    const raw = await fs.readFile(CONFIG_FILE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<ExclusiveCircleEventConfig>;
    return sanitizeEventConfig(parsed);
  } catch {
    return { ...DEFAULT_EVENT_CONFIG };
  }
}

export async function getComputedStoredEvent(): Promise<ComputedEventDetails> {
  const config = await getStoredEventConfig();
  return computeEventDetails(config);
}

export async function saveStoredEventConfig(
  input: Partial<ExclusiveCircleEventConfig>
): Promise<ExclusiveCircleEventConfig> {
  const sanitized = sanitizeEventConfig(input);
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify(sanitized, null, 2) + '\n', 'utf8');
  return sanitized;
}
