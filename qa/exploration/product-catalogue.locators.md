# Product catalogue features — live locators (2027-01-01, read-only, build 1.0.8.0)

Captured with write requests blocked. "snapshot" = seen in an accessibility snapshot; "DOM" = read from page text or markup only, so confirm with a snapshot before automating.

| Page (role) | Element | Locator | Source |
| --- | --- | --- | --- |
| `/Configuration/Products` (tech) | page heading | getByRole('heading', { name: 'Product Configuration' }) | snapshot |
| same | Kit toggle | getByRole('button', { name: 'Enable Kit Feature' }) | snapshot |
| same | Assembly toggle | getByRole('button', { name: 'Enable Assembly Feature' }) | snapshot |
| same | Modifier Groups toggle | getByText('Enable Modifier Groups/Shared Bar Codes', { exact: true }) — `<a class="btn">` without href: no button role, unlike Kit and Assembly | snapshot |
| `/Configuration/Markups` (tech) | page heading | getByRole('heading', { name: 'Markups from Cost', level: 3 }) | snapshot |
| `/Configuration/Receipts` (tech) | heading, tab | getByRole('heading', { name: 'Receipt Control', level: 3 }); getByRole('tab', { name: 'Orders', exact: true }) | snapshot |
| `/Configuration/Receipts` > tab Orders (tech) | line-item name | getByRole('button', { name: 'Print the Line-item Discount Name on Receipts' }) | snapshot |
| same | line-item amounts | getByRole('button', { name: 'Print Line-item Dollar Amounts on Receipts' }) | snapshot |
| `/Configuration/DiscountPricing` (tech) | tabs | getByRole('tab', { name: 'Automatic Discounts' / 'Volume Discounts' }) | snapshot |
| same | page heading | getByRole('heading', { name: 'Discount Pricing', level: 3 }) | snapshot |
| same, tab Volume Discounts | wizard actions | getByRole('combobox', { name: 'Wizard Action', exact: true }) with options 'Select Wizard Action', 'Create Volume Discounts for Products', 'Remove Volume Discounts from Products' | snapshot |
| `/Configuration/R2RCopyProducts` (tech) | tabs | getByRole('tab', { name: 'Copy Products' / 'History' / 'Package Type Mapping' }) | snapshot |
| same | source retailer | getByRole('combobox', { name: /Select Retailer to Copy From/ }) | snapshot |
| `/Inventory/Product/{id}` > tab Pricing (tech) | automatic discount | getByRole('button', { name: 'Change Automatic Discount' / 'Remove Automatic Discount' }) | snapshot |
| same | product markup | getByRole('checkbox', { name: 'Use Product Specific Markup' }) (disabled until Edit Markup Settings) | snapshot |
| same | tab, markup edit | getByRole('tab', { name: 'Pricing', exact: true }); getByText('Edit Markup Settings', { exact: true }) — `<a class="btn">` without href | snapshot |
| `/Inventory/Product/0` (tech) | Item Type | getByRole('combobox', { name: 'Item Type', exact: true }); offered at CWC: Standard, Kit, Non-Inventory, Auto-Return. **Assembly is not offered**: the option is in the markup with `display: none` (`visible: IsAssemblyEnabled && CanChangeItemTypeToAssembly`), checked twice, also 10 s after load | snapshot + DOM |
| `/Inventory/Product/{id}` > tab Pricing (tech) | discounts | getByRole('button', { name: 'Apply Discounts to Price Levels' / 'Add Volume Discount' }) | snapshot |
| `/Admin/Details/{id}` > R2R Copy Product (super user) | panel | getByRole('group', { name: 'Copy Products Configuration', exact: true }) — a fieldset legend, not a heading | snapshot |
| same | controls (in the panel) | getByRole('button', { name: 'Products Available From' / 'Products Available To' / 'Retailer Search' / 'Select All (Selected: 0)' / 'Remove Selected' }) | snapshot |
| same | grid (GRID-SU-07) | getByText('Products Available From Retailers', { exact: true }); getByRole('table') in the panel; columnheaders Name, Account Number, Type, Company Code + 2 unnamed; cell 'There are no retailers in the system yet.' | snapshot |
| `/Admin/Details/{id}` > Modules (super user) | discount modules | `ModulesTabComponent.item('Products & Inventory', 'Discount Pricing')`, `item('Reports', 'Volume Discount Pricing')` (`<a>` without href, as all module items) | snapshot |

## Module and flag state
| Company | Discount Pricing | Volume Discount Pricing | Kits | Assemblies | Kit flag | Assembly flag | Modifier Groups flag |
| --- | --- | --- | --- | --- | --- | --- | --- |
| CWC | on | off | on | on | on | off | off |
| Distribu-HQ | on | off | off | off | off | off | off |
| Evolve | on | off | off | off | not read | not read | not read |

Non-tech at CWC: `/Configuration/R2RCopyProducts` and `/Configuration/ProductMarkupImport` show "This option is not valid for current user."; Products, Markups and Discount Pricing open.

## Pricing-tab save request (Q-INV-034)
- Trigger: first click on the **Pricing** tab of a product (not page load), non-master company.
- `POST /Inventory/ApplyVolumeDiscountToPriceLevel`, form-encoded, `productId=479800&applyVolumeDiscountToPriceLevels=false`.
- Cause (client code): the observable starts empty, is set to the stored value, and its subscriber posts every change.
- Automation: stub it with `route.fulfill` and `{"Success":true}` so nothing reaches the server.
