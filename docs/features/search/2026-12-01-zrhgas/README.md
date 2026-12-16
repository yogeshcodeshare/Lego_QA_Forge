# Feature: search (home page)

Recorded <phone>:01 UTC from https://lego.saudiblocks.com/saudi-en/ with QA Forge.

## What the feature does

The search feature is initiated by clicking an icon on the home page, which reveals an input box. It provides autocomplete suggestions for products and keywords once at least three characters are typed, and also supports searching by SKU. Users can clear the input field with a dedicated icon, and clicking a product suggestion navigates to its specific product detail page.

## Rules

- **R1** The home page displays a search icon in the upper right corner. Clicking this icon opens a search input box.  
  _"We have a search icon at the right Upper side corner okay I'm clicking on it"_
- **R2** The search input box displays 'Enter Keyword or Item' as its placeholder text.  
  _"you have to verify the placeholder in the box which is written enter keypad keyword or item"_
- **R3** Autocomplete suggestions (including products and keywords) appear below the search bar only after at least 3 characters are typed into the input box.  
  _"Once I add third text bum Sorry character Then it shows the item In the search Uh below mini search Pop-Up okay"_
- **R4** The autocomplete pop-up displays both product suggestions (with names and prices) and keyword suggestions.  
  _"when I search bum it shows some two product and search for Some keywords also it's showing correctly"_
- **R5** The search input box contains a 'Clear Field' (cross) icon. Clicking this icon clears the input field.  
  _"in the input text It has a cross icon Where if I Mouse over or that cross icon it shows the clear field okay Uh I I'm clicking on it that cross icon Uh once I clicked on it it It remove all the keyword"_
- **R6** The search feature supports searching by SKU (item number), displaying relevant product suggestions.  
  _"four zero six four seven is a SKU for Lego Lotus flower okay so it's showing only one item for that particular"_
- **R7** Clicking a product suggestion in the autocomplete pop-up navigates the user to that product's Product Detail Page (PDP).  
  _"Once we get some search product and if user clicked on the product it should land on the Item Or a product Pdp page product detail page"_

## Questions and answers

- **What is the expected behavior when typing 1 or 2 characters and pressing Enter? The tester states 'it won't search anything' for 'bu' but the system lands on a search results page with 1597 products.**  
  nothing should search with 1 or 2 character 
no search result pop up
- **What is the expected behavior when a search query (keyword or SKU) yields no results? The tester expects 'some validation message'.**  
  it need to show but right now not added you can log this issue or bug
- **What happens if the search input box is empty and the user presses Enter?**  
  nothing should happened only refresh the page
- **Is there any specific visual or functional behavior expected when hovering over the search icon on the home page, or the 'Clear Field' icon in the search input?**  
  no any additional

## Test cases created

- [TC-HOME-SEARCH-001](../../../../testcases/home/TC-HOME-SEARCH-001.json) Verify Search Icon and Input Box Appearance
- [TC-HOME-SEARCH-002](../../../../testcases/home/TC-HOME-SEARCH-002.json) Verify Autocomplete Behavior for Less Than 3 Characters (Bug)
- [TC-HOME-SEARCH-003](../../../../testcases/home/TC-HOME-SEARCH-003.json) Verify Autocomplete Suggestions for 3+ Characters (Keywords and Products)
- [TC-HOME-SEARCH-004](../../../../testcases/home/TC-HOME-SEARCH-004.json) Verify Autocomplete for a Complete Keyword
- [TC-HOME-SEARCH-005](../../../../testcases/home/TC-HOME-SEARCH-005.json) Verify Clear Field Functionality
- [TC-HOME-SEARCH-006](../../../../testcases/home/TC-HOME-SEARCH-006.json) Verify Search by SKU (Item Number)
- [TC-HOME-SEARCH-007](../../../../testcases/home/TC-HOME-SEARCH-007.json) Verify Navigation to Product Detail Page from Autocomplete
- [TC-HOME-SEARCH-008](../../../../testcases/home/TC-HOME-SEARCH-008.json) Verify Behavior for No Search Results (Bug/Enhancement)
- [TC-HOME-SEARCH-009](../../../../testcases/home/TC-HOME-SEARCH-009.json) Verify Behavior for Empty Search Input and Enter Press

## Steps

1. Open /saudi-en/  
   _Oh hey I'm describing the search features okay so in the home page We have a search icon at the right Upper side corner okay I'm clicking on it_

   ![Step 1](screenshots/01.jpg)

2. Screenshot of the page at this moment  
   _Uh Uh it just once I clicked on that icon it just opened Uh input box okay Uh you have to verify the placeholder in the box which is written enter keypad keyword or item Okay so I'm writing some keyword_

   ![Step 2](screenshots/02.jpg)

3. Type "bu" into combobox "Enter Keyword or Item"  
   _The rule it is once I write_

   ![Step 3](screenshots/03.jpg)

4. Press Enter in combobox "Enter Keyword or Item"  
   _Two texts or two texts bu it won't search anything if I enter it it won't search_

   ![Step 4](screenshots/04.jpg)

5. Lands on search results page "SEARCH RESULTS FOR: 'BU'"

   ![Step 5](screenshots/05.jpg)

6. Type "bum" into combobox "Enter Keyword or Item"  
   _Okay that be you correctly means means the it searches according to bu but it won't show any results Below this search bar Once I add third text bum Sorry character Then it shows the item In the search Uh below mini search Pop-Up okay_

   ![Step 6](screenshots/06.jpg)

7. Screenshot of the page at this moment  
   _I will take one screenshot To see in the screenshot uh when I search bum it shows some two product and search for Some keywords also it's showing correctly so I'm adding some additional words additional character_

   ![Step 7](screenshots/07.jpg)

8. Type "bumblebee" into combobox "Enter Keyword or Item"  
   _Okay so I added a perfect word of a bumblebee so it shows uh the product related to Bumblebee only So this is the for this is related to keyword Again uh in the input text It has a cross icon Where if I Mouse over or that cross icon it shows the clear field okay_

   ![Step 8](screenshots/08.jpg)

9. Click button "Clear Field"  
   _Uh I I'm clicking on it that cross icon Uh once I clicked on it it It remove all the keyword okay now I'm adding the Item scale Which is in the number form_

   ![Step 9](screenshots/09.jpg)

10. Type "40647" into combobox "Enter Keyword or Item"  
   _So 406 I added It shows Results according to 406 then I additionally I am adding 4 7 as well So four zero six four seven is a SKU for Lego Lotus flower okay so it's showing only one item for that particular I'm removing some And giving some on Which is not related to any product so it should show some validation message So likewise Once we get some search product and if user clicked on the product it should land on the Item Or a product_

   ![Step 10](screenshots/10.jpg)

11. Click "LEGO® Lotus Flowers"  
   _Pdp page product detail page_

   ![Step 11](screenshots/11.jpg)

12. Lands on product page "LEGO® Lotus Flowers"  
   _Okay so verify that_

   ![Step 12](screenshots/12.jpg)


## What the tester explained

Oh hey I'm describing the search features in the home page we have a search icon at the right upper side corner I'm clicking on it it just once I clicked on that icon it just opened input box.

You have to verify the placeholder in the box which is written enter keypad keyword or item I'm writing some keyword the rule it is once I write.

Two texts or two texts bu it won't search anything if I enter it won't search that be you correctly means the it searches according to bu but it won't show any results below this search bar once I add third text bum sorry character then it shows the item in the search below mini search pop-Up I will take one screenshot.

To see in the screenshot when I search bum it shows some two product and search for some keywords also it's showing correctly so I'm adding some additional words additional character.

I added a perfect word of a bumblebee so it shows the product related to Bumblebee only so this is the for this is related to keyword again in the input text it has a cross icon.

Where if I Mouse over or that cross icon it shows the clear field I'm clicking on it that cross icon once I clicked on it it remove all the keyword now I'm adding the item scale which is in the number form so 406 I added it shows.

Results according to 406 then I additionally I am adding 4 7 as well so four zero six four seven is a SKU for Lego Lotus flower it's showing only one item for that particular I'm removing some and giving some on.

Which is not related to any product so it should show some validation message so likewise once we get some search product and if user clicked on the product it should land on the item or a product pdp page product detail page verify that.
