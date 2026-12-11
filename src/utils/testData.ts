import { randomUUID } from "node:crypto";

export type PostPayload = {
  title: string;
  body: string;
  userId: number;
};

export function createSyntheticPost(): PostPayload {
  const identifier = randomUUID();

  return {
    title: `portfolio-test-${identifier}`,
    body: `Synthetic test payload ${identifier}.`,
    userId: 1,
  };
}
