# Edit User Group Section

> **Module:** `ssi_user_group_section`\
> **Model:** `user_group_section`\
> **Menu:** Settings > Technical > User Group Section > User Group Sections\
> **Actor:** `base.group_system` (Administration / Settings)\
> **Requires:** `01-create`\
> **Inline Actions:** `action_generate_code` (Generate Code), `action_reset_code` (Reset
> code)

## Pre-Condition

- **Record:** The user group section to change exists.
- **Access:** User is in the **Administration / Settings** group and developer mode is
  active (the menu is under **Technical**).

## Flow

1. Open the **Settings > Technical > User Group Section > User Group Sections** menu.
2. Find and open the record to edit.
3. Click the **Edit** button.
4. Change the fields as needed, for example **Name** or **Sequence**. For **Code**:
   - **Generate Code** (header) assigns a code from the sequence template while the code
     is `/`.
   - **Reset code** (list header, after selecting records) sets it back to `/`.
5. Click **Save**.

## Post-Condition

- The record is updated with the new values.
