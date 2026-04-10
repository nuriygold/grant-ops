# Marco Azure Compatibility Bug

## Summary

Grant-Ops can open correctly in Marco, but Azure-backed interactive use is currently blocked by a request-parameter mismatch in the Marco/Claw runtime.

The API returns:

```text
400 Bad Request (invalid_request_error): Unsupported parameter: 'max_tokens' is not supported with this model. Use 'max_completion_tokens' instead.
```

## Environment

- CLI: Claw Code CLI v0.1.0
- Workspace: `/Users/claw/Grant-Ops`
- Azure base URL: `https://blessed-abundance-resource.cognitiveservices.azure.com/openai/v1`
- Tested models:
  - `gpt-5.4-mini`
  - `gpt-5.3-chat`
  - `gpt-4.1`

## Repro

1. Launch `marco` or `grantops`
2. Start an interactive session with Azure credentials set
3. Enter any prompt such as `start`
4. Observe the request fail before normal workspace handling begins

## Root Cause

This is not a Grant-Ops prompt problem and not a launcher problem.

The Marco/Claw Azure request layer appears to send `max_tokens`, while this Azure GPT endpoint expects `max_completion_tokens`.

## Patch Request

Update the Azure/OpenAI request builder in Marco/Claw so Azure chat requests use:

- `max_completion_tokens`

instead of:

- `max_tokens`

for modern Azure GPT model paths that require it.

## Why It Matters

This issue blocks Grant-Ops from starting inside Marco on the intended Azure setup, so it should be resolved before deeper Grant-Ops porting or skill work.
