import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "3kc1pgyc",
  token:
    "skr2f1ce22GUapOOr95kky5XwpO4m5W1mycPaVw6Ss1y5tK3npD3mPqVxnkKLXubw4B7yeQkh1e3H50A8zxXI7dLsLvF1xQVyjtRHCwfBpwki2o0i0ArPdwCAHKMY9iN6pzoAT9Vlb9Z0Acvd0mAJfDX3TrRWrhU0824F0aZjjtvhFeIikgK",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});
