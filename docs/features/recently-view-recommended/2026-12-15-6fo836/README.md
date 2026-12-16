# Feature: recently-view-recommended (pdp page)

Recorded <phone>:00 UTC from https://lego.saudiblocks.com/saudi-en/ with QA Forge.

## What the feature does

The recently-viewed feature tracks products opened by the user across the website (from categories, home page, or recommendations) and displays them in a recently viewed section on product detail pages. The system should correctly update and show these previously visited items in sequence as the user navigates through different pages.

## Rules

- **R1** When a user visits a product detail page, a recently viewed section must appear further down the page displaying the items the user previously opened.  
  _"after you move to downward page here it is showing a recently view section Under this recently view check section Uh whatever the item we open May user open that it is showing"_
- **R2** Opening items through different navigation paths (such as the home page, categories, or recommendation sections) must still correctly record and display those items in the recently viewed section.  
  _"I am clicked on many different ways like I selected some item from recommended For you section I go to some category and open some item Or I go to the home page and open Uh some items so those are item I open are show in the recently view"_

## Questions and answers

- **What is the maximum number of items that should be stored and displayed in the recently viewed section?**  
  that i also dont know but you can try for 10 item
- **Should duplicate visits to the same product update its position to the front of the recently viewed list, or should each product only appear once?**  
  no duplicate should allown to show in the recently view section
yes check the sorting and deduplication as well

## Test cases created

- [TC-PDP-RECENTLYVIEW-001](../../../../testcases/pdp/TC-PDP-RECENTLYVIEW-001.json) Recently Viewed Section Displays Previously Opened Products
- [TC-PDP-RECENTLYVIEW-002](../../../../testcases/pdp/TC-PDP-RECENTLYVIEW-002.json) Recently Viewed Section Deduplicates Repeated Product Views
- [TC-PDP-RECENTLYVIEW-003](../../../../testcases/pdp/TC-PDP-RECENTLYVIEW-003.json) Recently Viewed Section Maximum Item Limit

## Steps

1. Open /saudi-en/  
   _So this is a home page Right and you can go to any of the product detail Page by clicking on_

   ![Step 1](screenshots/01.jpg)

2. Click link "Doctor Doom Bust"  
   _Item okay just I'm clicking on one item_

   ![Step 2](screenshots/02.jpg)

3. Lands on product page "Doctor Doom Bust"  
   _It will landed on a product detail page okay so you just move to the down page_

   ![Step 3](screenshots/03.jpg)

4. Click "Explore this set"  
   _Okay so after you move to downward page here it is showing a recently view section Under this recently view check section Uh whatever the item we open May user open that it is showing And below it is showing recommended for you okay it is Auto generated item Uh by the system Are showing correct so We have to only check The recent view item are showing correctly or not by opening three four different items_

   ![Step 4](screenshots/04.jpg)

5. Click link "New"

   ![Step 5](screenshots/05.jpg)

6. Lands on category page "NEW"

   ![Step 6](screenshots/06.jpg)

7. Click link "store logo"

   ![Step 7](screenshots/07.jpg)

8. Lands on home page "LEGO® KSA CERTIFIED STORE"

   ![Step 8](screenshots/08.jpg)

9. Click link "LEGO® Dragonborn Paladin Key Chain"

   ![Step 9](screenshots/09.jpg)

10. Lands on product page "LEGO® Dragonborn Paladin Key Chain"

   ![Step 10](screenshots/10.jpg)

11. Click element div.product-items.widget-product-grid > div.product-item.-amrelated-clicked:nth-of-type(3) > div.product-item-info > a.product-item-photo.product-carousel-click

   ![Step 11](screenshots/11.jpg)

12. Lands on product page "LEGO® Ferrari SF90 XX Stradale Sports Car"

   ![Step 12](screenshots/12.jpg)

13. Click element div.menu-container.horizontal-menu > div.menu.horizontal > ul.md-top-menu-items > li.showonclick.dropdown:nth-of-type(1)

   ![Step 13](screenshots/13.jpg)

14. Click link "Interests"

   ![Step 14](screenshots/14.jpg)

15. Click link "Adults Welcome"

   ![Step 15](screenshots/15.jpg)

16. Lands on category page "ADULTS WELCOME"

   ![Step 16](screenshots/16.jpg)

17. Click element ol.products.list > li.item.product:nth-of-type(4) > div.product-item-info > a.product.photo

   ![Step 17](screenshots/17.jpg)

18. Lands on product page "Dragon Ball: Shenron & Goku"

   ![Step 18](screenshots/18.jpg)

19. Click element div.product-items.widget-product-grid > div.product-item.-amrelated-clicked:nth-of-type(3) > div.product-item-info > a.product-item-photo.product-carousel-click

   ![Step 19](screenshots/19.jpg)

20. Lands on product page "LEGO® Epic Battle: Spider-Man vs. Sandman"  
   _See uh see I am clicked on many different ways like I selected some item from recommended For you section I go to some category and open some item Or I go to the home page and open Uh some items so those are item I open are show in the recently view We have Or verify this thing okay Yes do this assertion_

   ![Step 20](screenshots/20.jpg)


## What the tester explained

So this is a home page right and you can go to any of the product detail Page by clicking on item just I'm clicking on one item it will landed on a product detail page you just move to the down page.

After you move to downward page here it is showing a recently view section under this recently view check section whatever the item we open May user open that it is showing.

And below it is showing recommended for you it is Auto generated item by the system are showing correct so we have to only check the recent view item are showing correctly or not by opening three four different items.

See I am clicked on many different ways like I selected some item from recommended for you section I go to some category and open some item or I go to the home page and open.

Some items so those are item I open are show in the recently view we have or verify this thing yes do this assertion.
