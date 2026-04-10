# Mode: batch

Process multiple funding opportunities through the batch runner.

Each worker should:

1. read founder context
2. evaluate one opportunity
3. save a report
4. emit one tracker TSV line

Use `batch/batch-runner.sh` with the provider adapter in `batch/run-worker.mjs`.
