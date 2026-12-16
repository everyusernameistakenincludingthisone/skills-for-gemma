---
name: your-skill-name
description: One or two short sentences saying what the skill does and the keywords that should trigger it. Keep it short, small models read this to decide when to use the skill.
---

# Skill title

## When to use
Say when the model should use this skill.

## Instructions
For a text-only skill, write the instructions the model should follow here and delete the scripts folder.

For a JavaScript skill, tell the model exactly how to call the tool:

1. Call the `run_js` tool with these exact parameters:
   - script name: index.html
   - data: a JSON string with these fields:
     - field_name: what to put in it
2. Read the tool result and answer the user from it.
