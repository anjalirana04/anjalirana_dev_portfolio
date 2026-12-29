// The demo run shown in the hero. "at" and "size" are percentages of the timeline.
export const chains = ['Ethereum', 'Solana', 'Polygon', 'TRON', 'BNB Chain', 'Avalanche', 'Bitcoin'];
export const services = ['wallet-app', 'api', 'queue', 'worker-1', 'worker-2', 'chain'] as const;
export type Span = { service: (typeof services)[number]; label: string; at: number; size: number; state: 'ok' | 'fail'; log: string };

export function run(chain: string, crash: boolean): Span[] {
  const start: Span[] = [
    { service: 'wallet-app', label: 'Sign transfer', at: 0, size: 13, state: 'ok', log: `transfer to ${chain} signed` },
    { service: 'api', label: 'Check JWT', at: 13, size: 12, state: 'ok', log: 'token valid, request accepted' },
    { service: 'queue', label: 'Publish to Kafka', at: 25, size: 11, state: 'ok', log: 'message stored in the queue' },
  ];
  if (!crash) {
    return [...start,
      { service: 'worker-1', label: 'Send once', at: 36, size: 28, state: 'ok', log: 'message picked up and sent' },
      { service: 'chain', label: 'Confirm', at: 64, size: 36, state: 'ok', log: `confirmed on ${chain}` },
    ];
  }
  return [...start,
    { service: 'worker-1', label: 'Crashed', at: 36, size: 15, state: 'fail', log: 'process exited, message not acknowledged' },
    { service: 'worker-2', label: 'Retry, send once', at: 51, size: 23, state: 'ok', log: 'transfer ID checked, not sent before, sending' },
    { service: 'chain', label: 'Confirm', at: 74, size: 26, state: 'ok', log: `confirmed on ${chain}, one transfer` },
  ];
}
