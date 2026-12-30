/* Lettine settings — edit these, no coding needed.
   price:       what the unlock screen shows, e.g. "US$9" or "NT$290"
   checkoutUrl: the link to your payment page (Polar, Paddle, Gumroad…). Leave "" until you have one.
   ownerCodes / unlockCodes: codes are stored scrambled (SHA-256), so nobody can read them here.
     Make a new one in the browser console:  crypto.subtle.digest('SHA-256', new TextEncoder().encode('YOUR-CODE'))
     or ask Claude to add codes for you. */
window.LETTINE = {
  price: "Coming soon",
  checkoutUrl: "",
  ownerCodes: ["0d4fcc5fc1e35dcc06ea4f2b63385b85a4e34a26c8887a1e21b9ca2c5f7f36f4"],
  unlockCodes: [
    "c59b189080df7142283564e00a1e73e76b26053c327292b6cb7de42f4819d94c",
    "83d47c698ebb5334547012012fbc43456290dc41ba2cfbca799e0e626a0b6c43",
    "c0820e0c167c3d17a75c44fb5214effb8b2755023ea0c7e563664e63d09d4c9a",
    "5458dbe4bf99a4804601d9dd206626cef680dc23bf5a95ef5910197dc753a968",
    "f4de37dc71cbccc90564dbbccc3bc74721241a98d4f23bcbb04fe00616f3e5bf"
]
};
