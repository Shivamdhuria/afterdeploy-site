# Name the screens and buttons of an Android app for Afterdeploy

Give this whole file to your coding agent, in the repository of your app.

Label this Android app so that an automated scout can find and walk every path
in it. The scout reads the accessibility tree over adb, not the source code.

RULES
- Change nothing that a user can see: no layout, text, colour, motion or timing.
- Change no behaviour. Do not rename a test tag that exists.
- Put anything that is only for tests in the debug build. Do not commit.

1. PUBLISH THE TAGS
Set `Modifier.semantics { testTagsAsResourceId = true }` on the root of the content
of each activity. A Dialog, ModalBottomSheet, DropdownMenu and Popup is a window of
its own: set it again on the root of the content of each one.

2. NAME EACH SCREEN
Put `Modifier.testTag("route:<name>")` on the root of each screen, on a modifier
that the screen already applies, so that no node is added.
- Take the name from navigation, never from words on the screen.
- Use the pattern, not the value: `route:product/{productId}`, not
  `route:product/8841`.
- Tabs or steps that a user sees as different places get a name each:
  `route:sign_in/phone`, `route:sign_in/code`. A loading or error state does not.
- A sheet, dialog, picker, menu and full-screen cover is a place too. Name it for
  what it is, not for where it opened: `route:sign_in`, `route:picker/sort`. The
  screen below keeps its own name; the scout uses the one on top.
- The name must leave the tree when the sheet closes. If a hidden sheet stays
  composed, add the tag only while it is visible.
- Do not name a tooltip, a snackbar or a loading overlay.

3. GIVE EACH CONTROL AN ID
Put `Modifier.testTag("<id>")` on buttons, icon buttons, text fields, tabs,
navigation items, menu items, switches, checkboxes, filters and links.
- The tag must be on the node that receives the click, not on its parent. For a
  text field, on the TextField itself.
- Lower case and `_`: `sign_in`, `email_field`, `nav_home`, `filter_audio`,
  `terms_switch`, `go_back`, `close_sheet`.
- Unique on its screen, and the same on every launch: no index, no database key.
- Every row of one kind in a list has the same id: `product_tile`, and `add_to_cart`
  inside it. Not `product_tile_8841`.
- Give an id to each pager, carousel, slider and drag handle. Say in its text or
  contentDescription what it wants, for example "Hold and drag to open".
- An icon button with no text needs a contentDescription.
- A Canvas that handles touch itself needs `Modifier.semantics { onClick(...) }`
  and a tag.
- Do not hide a WebView from accessibility. Put the screen name on the native
  screen that holds it.

4. MAKE THE DEBUG BUILD REPEATABLE AND SAFE
The scout clears the app's data before each run, and presses everything,
including "Pay now" and "Delete account".
- It talks to a test backend, never to production. Payments use a test mode. No
  email, SMS or push goes to a real person.
- One test account always exists, and it can sign in with no real email, SMS code,
  captcha or fingerprint. It is not locked after wrong tries.
- No A/B test, remote flag or tooltip that shows only sometimes.
- No rating prompt, forced update, SDK consent dialog or advertisement. Android's
  own permission dialog is fine.
- No FLAG_SECURE: every screenshot would be black.
- The debug build installs from a clean checkout with one gradle command, keeps its
  applicationId, and is always signed with the same key.

LEAVE ALONE: animations, toasts, and how messages are shown, also when they make a
screen hard to read. The scout handles these.

CHECK EACH SCREEN
Install the debug build, open the screen, and run:

adb shell uiautomator dump /data/local/tmp/ui.xml
adb exec-out cat /data/local/tmp/ui.xml > ui.xml
grep -o 'resource-id="route:[^"]*"' ui.xml
python3 - <<'EOF'
import xml.etree.ElementTree as ET
for n in ET.parse("ui.xml").iter("node"):
    if n.get("clickable") == "true":
        words = next((c.get("text") or c.get("content-desc") for c in n.iter("node")
                      if c.get("text") or c.get("content-desc")), "")
        print(f'{n.get("resource-id") or "(NO ID)":<28} {words!r}')
EOF

- The last `route:` line is the name of the screen, sheet or dialog on top, and it
  is gone after that one closes.
- `(NO ID)` is right only for a row of data that is not a control of its own.
- If the dump fails with an "idle state" error, something on the screen is moving.
  Leave it and go to the next screen.

When you are done, say which of the four parts are complete and what you could not
do. Do not write a password or a key in your answer.
