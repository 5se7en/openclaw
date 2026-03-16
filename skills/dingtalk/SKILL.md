---
name: dingtalk
description: Correct UI flow for DingTalk (钉钉) on macOS when automating with Peekaboo or exec.
metadata: { "openclaw": { "os": ["darwin"], "emoji": "📱" } }
---

# DingTalk (钉钉) application guide

Use this skill when the user asks to **open DingTalk**, **send a message** to a contact in DingTalk, or **automate DingTalk** in any way. It describes the correct sequence and Peekaboo commands so the agent does not type the wrong content into the wrong field, and so the agent can verify that contact search and message send succeeded.

## Step 0: Parse the user request (mandatory, before any action)

Before running any Peekaboo command, **always** extract from the user’s sentence:

- **Contact** = the person or group to message (e.g. 王强). This string goes **only** in the **search box**.
- **Message** = the text to send (e.g. 6:30下班). This string goes **only** in the **chat input** after the chat is open.

Example: “给王强发条消息，6:30下班” → contact = `王强`, message = `6:30下班`. Write them down or keep them in mind; use contact in search, message in chat. **Never** type the message text into the search box.

## Critical: two different input fields

- **Search field** (窗口顶部): Used **only** to find contacts/groups/chats by **name**. Type **only the contact name** (e.g. 王强). **Never type the message content here** — if you do, the message will not be sent and the user will see it stuck in the search UI (e.g. “综合” / “聊天记录” / “AI 搜问”).
- **Chat message input** (打开与某人的会话后的输入框): Type the **message to send** (e.g. 6:30下班) only here, then press Enter to send.

**Wrong**: Search box shows “6:30下班” or any message text → task failed.  
**Right**: Search box shows “王强” (or the contact name); after opening the chat, chat input has the message and you press Enter to send.

## Peekaboo shortcuts (钉钉 Mac 默认)

- **Open search**: `peekaboo hotkey --keys "cmd,f" --app DingTalk`. (If the user changed it in 钉钉 → 偏好设置 → 快捷键 → 搜索, use that combo, e.g. `ctrl,shift,f`.)
- **Select first result / send**: `peekaboo press return --app DingTalk`, or `peekaboo type "..." --return --app DingTalk` when typing the message.
- **Keep execution fast**: Use short waits only where necessary (`peekaboo sleep 0.5` or `1`). Run the flow in one sequence without long pauses between steps; do not wait 30+ seconds before typing.

## Correct flow to send a message (contact = 王强, message = 6:30下班)

1. **Open DingTalk**  
   `open -a DingTalk` or `peekaboo app launch "DingTalk"`. Ensure DingTalk is frontmost.

2. **Open search**  
   `peekaboo hotkey --keys "cmd,f" --app DingTalk` then `peekaboo sleep 0.5`.

3. **Type only the contact name in the search box**  
   `peekaboo type "王强" --app DingTalk`. Do **not** type “6:30下班” or any message here.

4. **Wait for results, then select the contact**  
   `peekaboo sleep 1` then `peekaboo press return --app DingTalk`.

5. **Wait for chat to open, then type the message in the chat input**  
   `peekaboo sleep 0.5` then `peekaboo type "6:30下班" --return --app DingTalk`.

6. **Verify send** using the rules below; do not report success until the screenshot matches.

## How to verify success (do not report success unless these hold)

- **Contact search success**: After step 3, take `peekaboo see --app DingTalk --annotate --path /tmp/dingtalk-search.png`. The search results list must show the **contact name** (e.g. 王强). If you see “无结果” or the search box shows the **message** text, you have failed: do not press Return to “open chat”; tell the user the contact was not found.
- **Message send success**: After step 5, take `peekaboo see --app DingTalk --annotate --path /tmp/dingtalk-chat.png`.
  - **Success** = the window shows a **chat conversation** (with the contact name in title or context), the **last message bubble** is the text you sent (e.g. “6:30下班”), and the **chat input is empty**.
  - **Not success** = the window still shows the **search results** (e.g. “综合”, “聊天记录”, “AI 搜问”, or a search box with any text). If the screenshot is still the search UI, the message was **not** sent; do **not** say “消息已经成功发送”. Correct yourself and retry: open search → type **contact name** → Enter → then type **message** in chat input → Enter.

## Summary

- **Step 0**: Parse user request → contact vs message; search box = contact only; chat input = message only.
- **Never** put message text in the search box; use short sleeps (0.5–1 s) and run the flow without long delays.
- **Success** = screenshot shows chat conversation + last bubble is your message + input empty. **Failure** = screenshot shows search UI or search box with message text → do not report success.
