# Import Records from an XML File

> **Module:** `ssi_base_import_xml`\
> **Model:** `base_import_xml`\
> **Menu:** Contacts > Contacts (the **Import XML** button exists on every list view)\
> **Actor:** Settings (`base.group_system`)

## Pre-Condition

- **Access:** The user belongs to the **Settings** group (`base.group_system`).
- **Module:** The application that owns the target list view is installed (the example
  below uses **Contacts**).
- **Data:** An XML file that lists the records to import is available. Each `<record>`
  element has an `id` attribute, and the fields are given as `<field>` elements, for
  example a record of model `res.partner` with a `name` field.

## Flow

1. Open the **Contacts > Contacts** menu and switch to the list view.
2. Click the **Import XML** button on the control panel.
3. In the **Import from XML** dialog that appears, click **Upload your file** next to
   **XML File** _(required)_ and select the XML file.
4. Click **Import**.

## Post-Condition

- The records of the file are created, or updated when a record with the same `id` was
  imported before.
- The **Messages** area of the dialog shows
  `Created: … record(s). Updated: … record(s).`, followed by the errors of the records
  that could not be imported, if any.
