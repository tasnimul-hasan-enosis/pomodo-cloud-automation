# Pomodo Cloud — product catalogue features (6)

Source: feature summaries supplied by the QA engineer in the audit request of 2027-01-01. Labels are as supplied; where the live app differs, see the analysis Ambiguities tables. No validation or clean-up rules were supplied.

## 1. R2R Copy Products
- Super User -> Retailer -> **R2R Copy Product** tab: **Products Available From** / **To**, **Retailer Search**, ID **Search**, **Select**, **Add selected retailers**.
- Tech user only: **Configuration > Product & Inventory Control > R2R Copy Products**: retailer dropdown, Item Code **Search**, **Copy Price** + **Copy Cost**, **Select**, **Copy Product**, **Yes**; then **History** tab, **Search** (**Cancel** when the status is **Pending**).

## 2. Assembly & Kits
- **Configuration > Product & Inventory Control > Additional Product Config Options**: **Kit Feature**, **Assembly Feature**, **Save**.
- **Inventory > Products > Add**: Item Type **Assembly**, **Save & Continue**, **Assembly** tab, **Add Products**, **Include**, **Add Selected to Assembly**; the **Pricing** tab shows a read-only Base Price equal to the sum of the parts.
- Fixed price: enable **Assembly Package**, enter **Assembly Package Price**, **Save & Continue**.

## 3. Modifier Groups
- **Additional Product Config Options**: **Enable Modifier Groups/Shared Bar Codes**, **Save**.
- **Inventory > Modifier Groups > Add**: **Code**, **Description**, **Add Existing Product**, **Only Show Modifiers** + **Search**, **Include**, **Add Selected to Modifier Group**, **Save**.
- Product **Modifier Groups** tab: **Add Modifier Group**, **Code**, **Minimum**, **Maximum**, **Save**.

## 4. Product level markup
- **Inventory > Products > Pricing**: **Edit Markup Settings**, **Use Product Specific Markup**, **Mark Up Type**, **Mark Up Value**, **Save & Continue**; **Base Price** and **Price Level** update automatically.

## 5. Volume discount
- Super User **Modules**: enable **Discount Pricing** (Products & Inventory), **Save Modules & Continue**. Product **Pricing** tab: **Add Volume Discount**.
- **Configuration > Product & Inventory Control > Discount Pricing**: wizard **Create Volume Discounts for Products** (2 x **Qty Needed For Discount** + **Discount**, **Select Products**, Item Code **Search**, **Select**, **Preview Volume Discount for Selected Products**, **Run Wizard**, **Yes**) and **Remove Volume Discounts for Products** (**Preview Selected Products**, **Run Remove Wizard**, **Yes**).
- Report: Super User **Modules**: enable **Volume Discount Pricing** (Inventory); **Reports > Inventory Reports > Volume Discount Pricing** (**Show Only Products with Volume Discount**, **Show Report**; **Show Column Options**, price levels, **Save**).
- Orders & receipts: **Orders > Add Order**: Item Code + Enter, click the item, **Quantity to Order** + **Save** (a "D" badge), **Print Options**, **Print With Total Discounts**, **Print to PDF**. **Configuration > Report & Receipt Control > Receipt Control**: **Print the Line-item Discount Name on Receipts**, **Print Line-item Dollar Amounts on Receipts**, **Save**.
- Price levels: Product **Pricing**: **Apply Discounts to Price Levels**. **Customers > Customer List**: **Price Level** (for example **10% Off Bas Price**), **Save & Continue**, copy the Account Number; **Orders**: enter the Account Number, **Yes**; the price is updated.

## 6. Automatic discount
- **Inventory > Products > Pricing**: **Change Automatic Discount**, select a discount, **Save**; **Remove Automatic Discount**.
