# Set the Priority of an Activity

> **Module:** `ssi_activity`\
> **Model:** `mail.activity`\
> **Menu:** Customers\
> **Actor:** any internal user

## Pre-Condition

- **Record:** A contact exists, with a planned activity that has one full star.
- **Access:** User is an internal user with write access to the activity.

## Flow

1. Open the **Customers** list. The list of contacts is displayed.
2. Click the contact. The contact form is displayed.
3. In the chatter, look at the planned activity. One star is full and two stars are
   empty.
4. Click the third star of the activity. The three stars become full.
5. Click the third star again. No star is full any more.

## Post-Condition

- After step 4, the activity is shown with three full stars. The priority is saved at
  once; it stays the same after the page is reloaded.
- After step 5, the activity is shown with no full star. The priority is back to
  **Low**.
