(function () {
  // Change this to your real Play Store link
  var PLAY_URL = "https://play.google.com/store/apps/details?id=com.zayaai.app";

  // Add the countries from Play Console, e.g. ["India", "Nepal", "United States of America"]
  var COUNTRIES = ["India"];
  var MAP = {"Canada":"M19 0h0M21 0h0M23 0h0M24 0h0M26 0h0M27 0h0M28 0h0M17 1h0M18 1h0M19 1h0M20 1h0M22 1h0M23 1h0M24 1h0M25 1h0M26 1h0M27 1h0M15 2h0M16 2h0M17 2h0M18 2h0M19 2h0M20 2h0M22 2h0M25 2h0M26 2h0M27 2h0M28 2h0M11 3h0M12 3h0M13 3h0M14 3h0M15 3h0M16 3h0M18 3h0M19 3h0M20 3h0M21 3h0M24 3h0M26 3h0M29 3h0M30 3h0M11 4h0M12 4h0M13 4h0M14 4h0M15 4h0M16 4h0M17 4h0M18 4h0M19 4h0M20 4h0M21 4h0M22 4h0M23 4h0M24 4h0M25 4h0M29 4h0M30 4h0M32 4h0M11 5h0M12 5h0M13 5h0M14 5h0M15 5h0M16 5h0M17 5h0M18 5h0M19 5h0M20 5h0M21 5h0M22 5h0M23 5h0M24 5h0M30 5h0M11 6h0M12 6h0M13 6h0M14 6h0M15 6h0M16 6h0M17 6h0M18 6h0M19 6h0M20 6h0M21 6h0M22 6h0M23 6h0M29 6h0M30 6h0M13 7h0M14 7h0M15 7h0M16 7h0M17 7h0M18 7h0M19 7h0M20 7h0M21 7h0M22 7h0M23 7h0M24 7h0M29 7h0M30 7h0M31 7h0M32 7h0M14 8h0M15 8h0M16 8h0M17 8h0M18 8h0M19 8h0M20 8h0M21 8h0M22 8h0M23 8h0M24 8h0M25 8h0M26 8h0M28 8h0M29 8h0M30 8h0M31 8h0M32 8h0M14 9h0M15 9h0M16 9h0M17 9h0M18 9h0M19 9h0M20 9h0M21 9h0M22 9h0M23 9h0M24 9h0M25 9h0M26 9h0M27 9h0M28 9h0M29 9h0M30 9h0M31 9h0M32 9h0M26 10h0M27 10h0M28 10h0M29 10h0M31 10h0M34 10h0M27 11h0M28 11h0","Greenland":"M30 0h0M31 0h0M32 0h0M33 0h0M34 0h0M35 0h0M36 0h0M37 0h0M38 0h0M39 0h0M40 0h0M41 0h0M42 0h0M43 0h0M34 1h0M35 1h0M36 1h0M37 1h0M38 1h0M39 1h0M40 1h0M41 1h0M42 1h0M43 1h0M44 1h0M35 2h0M36 2h0M37 2h0M38 2h0M39 2h0M40 2h0M41 2h0M42 2h0M36 3h0M37 3h0M38 3h0M39 3h0M40 3h0M41 3h0M42 3h0M35 4h0M36 4h0M37 4h0M38 4h0M36 5h0M37 5h0","Norway":"M53 0h0M55 3h0M56 3h0M52 5h0M51 6h0M52 6h0","Russia":"M78 0h0M66 1h0M75 1h0M76 1h0M77 1h0M78 1h0M79 1h0M80 1h0M81 1h0M88 1h0M89 1h0M69 2h0M73 2h0M74 2h0M75 2h0M76 2h0M77 2h0M78 2h0M79 2h0M80 2h0M81 2h0M82 2h0M83 2h0M84 2h0M85 2h0M89 2h0M90 2h0M58 3h0M59 3h0M63 3h0M67 3h0M69 3h0M70 3h0M71 3h0M72 3h0M73 3h0M74 3h0M75 3h0M76 3h0M77 3h0M78 3h0M79 3h0M80 3h0M81 3h0M82 3h0M83 3h0M84 3h0M85 3h0M86 3h0M87 3h0M88 3h0M89 3h0M90 3h0M91 3h0M92 3h0M93 3h0M94 3h0M95 3h0M96 3h0M97 3h0M98 3h0M99 3h0M0 4h0M1 4h0M2 4h0M58 4h0M59 4h0M61 4h0M62 4h0M63 4h0M64 4h0M65 4h0M66 4h0M67 4h0M68 4h0M69 4h0M70 4h0M71 4h0M72 4h0M73 4h0M74 4h0M75 4h0M76 4h0M77 4h0M78 4h0M79 4h0M80 4h0M81 4h0M82 4h0M83 4h0M84 4h0M85 4h0M86 4h0M87 4h0M88 4h0M89 4h0M90 4h0M91 4h0M92 4h0M93 4h0M94 4h0M95 4h0M96 4h0M97 4h0M98 4h0M99 4h0M59 5h0M60 5h0M61 5h0M62 5h0M63 5h0M64 5h0M65 5h0M66 5h0M67 5h0M68 5h0M69 5h0M70 5h0M71 5h0M72 5h0M73 5h0M74 5h0M75 5h0M76 5h0M77 5h0M78 5h0M79 5h0M80 5h0M81 5h0M82 5h0M83 5h0M84 5h0M85 5h0M86 5h0M87 5h0M88 5h0M89 5h0M90 5h0M91 5h0M92 5h0M93 5h0M94 5h0M95 5h0M96 5h0M97 5h0M98 5h0M99 5h0M58 6h0M59 6h0M60 6h0M61 6h0M62 6h0M63 6h0M64 6h0M65 6h0M66 6h0M67 6h0M68 6h0M69 6h0M70 6h0M71 6h0M72 6h0M73 6h0M74 6h0M75 6h0M76 6h0M77 6h0M78 6h0M79 6h0M80 6h0M81 6h0M82 6h0M83 6h0M84 6h0M85 6h0M86 6h0M87 6h0M88 6h0M89 6h0M90 6h0M91 6h0M92 6h0M58 7h0M59 7h0M60 7h0M61 7h0M62 7h0M63 7h0M64 7h0M65 7h0M66 7h0M67 7h0M68 7h0M69 7h0M70 7h0M71 7h0M72 7h0M73 7h0M74 7h0M75 7h0M76 7h0M77 7h0M78 7h0M79 7h0M80 7h0M81 7h0M82 7h0M83 7h0M84 7h0M85 7h0M86 7h0M87 7h0M93 7h0M94 7h0M59 8h0M60 8h0M61 8h0M62 8h0M63 8h0M64 8h0M65 8h0M66 8h0M70 8h0M71 8h0M72 8h0M73 8h0M74 8h0M75 8h0M76 8h0M77 8h0M78 8h0M79 8h0M80 8h0M81 8h0M82 8h0M83 8h0M84 8h0M85 8h0M86 8h0M87 8h0M93 8h0M60 9h0M61 9h0M62 9h0M63 9h0M65 9h0M66 9h0M73 9h0M74 9h0M76 9h0M78 9h0M79 9h0M80 9h0M81 9h0M82 9h0M85 9h0M86 9h0M87 9h0M88 9h0M89 9h0M61 10h0M62 10h0M87 10h0M88 10h0M89 10h0M61 11h0M62 11h0M86 11h0M87 11h0","United States of America":"M5 3h0M6 3h0M7 3h0M8 3h0M9 3h0M10 3h0M4 4h0M5 4h0M6 4h0M7 4h0M8 4h0M9 4h0M10 4h0M4 5h0M5 5h0M6 5h0M7 5h0M8 5h0M9 5h0M10 5h0M4 6h0M5 6h0M6 6h0M7 6h0M12 7h0M15 10h0M16 10h0M17 10h0M18 10h0M19 10h0M20 10h0M21 10h0M22 10h0M23 10h0M24 10h0M25 10h0M16 11h0M17 11h0M18 11h0M19 11h0M20 11h0M21 11h0M22 11h0M23 11h0M24 11h0M25 11h0M26 11h0M29 11h0M30 11h0M16 12h0M17 12h0M18 12h0M19 12h0M20 12h0M21 12h0M22 12h0M23 12h0M24 12h0M25 12h0M26 12h0M27 12h0M28 12h0M29 12h0M16 13h0M17 13h0M18 13h0M19 13h0M20 13h0M21 13h0M22 13h0M23 13h0M24 13h0M25 13h0M26 13h0M27 13h0M28 13h0M16 14h0M17 14h0M18 14h0M19 14h0M20 14h0M21 14h0M22 14h0M23 14h0M24 14h0M25 14h0M26 14h0M27 14h0M28 14h0M18 15h0M19 15h0M20 15h0M21 15h0M22 15h0M23 15h0M24 15h0M25 15h0M26 15h0M27 15h0M22 16h0M23 16h0M27 16h0M27 17h0","Finland":"M57 3h0M57 4h0M56 5h0M57 5h0M58 5h0","Iceland":"M43 4h0M45 4h0","Sweden":"M54 4h0M55 4h0M56 4h0M53 5h0M54 5h0M53 6h0M54 6h0M53 7h0M54 7h0","United Kingdom":"M48 7h0M49 8h0","Latvia":"M56 7h0M57 7h0","Ireland":"M47 8h0","Germany":"M52 8h0M53 8h0M52 9h0M53 9h0","Poland":"M54 8h0M55 8h0M56 8h0M55 9h0M56 9h0","Belarus":"M57 8h0M58 8h0","Kazakhstan":"M67 8h0M68 8h0M69 8h0M64 9h0M67 9h0M68 9h0M69 9h0M70 9h0M71 9h0M72 9h0M63 10h0M64 10h0M65 10h0M66 10h0M67 10h0M68 10h0M69 10h0M70 10h0M71 10h0M72 10h0M73 10h0M64 11h0M65 11h0M67 11h0M68 11h0M69 11h0M70 11h0M71 11h0M65 12h0","France":"M50 9h0M49 10h0M50 10h0M51 10h0M50 11h0M51 11h0M35 24h0","Belgium":"M51 9h0","Czechia":"M54 9h0","Ukraine":"M57 9h0M58 9h0M59 9h0M58 10h0M59 10h0M60 10h0","Mongolia":"M75 9h0M77 9h0M75 10h0M76 10h0M77 10h0M78 10h0M79 10h0M80 10h0M81 10h0M82 10h0M76 11h0M77 11h0M78 11h0M79 11h0M80 11h0","China":"M83 9h0M84 9h0M74 10h0M83 10h0M84 10h0M85 10h0M86 10h0M72 11h0M73 11h0M74 11h0M75 11h0M81 11h0M82 11h0M83 11h0M84 11h0M85 11h0M72 12h0M73 12h0M74 12h0M75 12h0M76 12h0M77 12h0M78 12h0M79 12h0M80 12h0M81 12h0M82 12h0M83 12h0M84 12h0M71 13h0M72 13h0M73 13h0M74 13h0M75 13h0M76 13h0M77 13h0M78 13h0M79 13h0M80 13h0M81 13h0M82 13h0M72 14h0M73 14h0M74 14h0M75 14h0M76 14h0M77 14h0M78 14h0M79 14h0M80 14h0M81 14h0M82 14h0M72 15h0M73 15h0M74 15h0M75 15h0M76 15h0M77 15h0M78 15h0M79 15h0M80 15h0M81 15h0M82 15h0M73 16h0M74 16h0M75 16h0M77 16h0M78 16h0M79 16h0M80 16h0M81 16h0M82 16h0M83 16h0M77 17h0M78 17h0M79 17h0M80 17h0M81 17h0M82 17h0M78 18h0M80 18h0M80 19h0","Switzerland":"M52 10h0","Austria":"M53 10h0M54 10h0","Hungary":"M55 10h0","Romania":"M56 10h0M57 10h0M56 11h0M57 11h0","Italy":"M52 11h0M54 12h0M54 13h0","Bosnia and Herz.":"M54 11h0","Serbia":"M55 11h0","Uzbekistan":"M66 11h0M67 12h0M68 12h0M69 12h0M68 13h0","Japan":"M89 11h0M87 14h0M88 14h0M86 15h0","Spain":"M48 12h0M49 12h0M50 12h0M48 13h0M49 13h0","Albania":"M55 12h0","Greece":"M56 12h0M56 13h0","Turkey":"M57 12h0M59 12h0M61 12h0M57 13h0M58 13h0M59 13h0M60 13h0M61 13h0","Georgia":"M62 12h0","Azerbaijan":"M63 12h0","Turkmenistan":"M66 12h0M65 13h0M66 13h0M67 13h0","Kyrgyzstan":"M70 12h0M71 12h0","North Korea":"M85 12h0","Iran":"M62 13h0M63 13h0M63 14h0M64 14h0M65 14h0M66 14h0M63 15h0M64 15h0M65 15h0M66 15h0M64 16h0M65 16h0M66 16h0M66 17h0","Tajikistan":"M69 13h0M70 13h0","South Korea":"M85 13h0M85 14h0","Morocco":"M48 14h0M47 15h0M48 15h0M47 16h0M46 17h0M45 18h0","Algeria":"M50 14h0M51 14h0M49 15h0M50 15h0M51 15h0M52 15h0M48 16h0M49 16h0M50 16h0M51 16h0M52 16h0M48 17h0M49 17h0M50 17h0M51 17h0M52 17h0M50 18h0M51 18h0M52 18h0M51 19h0","Tunisia":"M52 14h0","Syria":"M60 14h0","Iraq":"M61 14h0M62 14h0M61 15h0M62 15h0","Afghanistan":"M67 14h0M68 14h0M69 14h0M67 15h0M68 15h0","Pakistan":"M70 14h0M69 15h0M70 15h0M67 16h0M68 16h0M69 16h0M67 17h0M68 17h0","India":"M71 14h0M71 15h0M70 16h0M71 16h0M76 16h0M69 17h0M70 17h0M71 17h0M72 17h0M73 17h0M75 17h0M70 18h0M71 18h0M72 18h0M73 18h0M74 18h0M70 19h0M71 19h0M72 19h0M73 19h0M70 20h0M71 20h0M72 20h0M71 21h0M71 22h0","Libya":"M53 15h0M56 15h0M53 16h0M54 16h0M55 16h0M56 16h0M53 17h0M54 17h0M55 17h0M56 17h0M55 18h0M56 18h0","Jordan":"M60 15h0","Mexico":"M19 16h0M20 16h0M21 16h0M20 17h0M21 17h0M22 17h0M21 18h0M22 18h0M21 19h0M22 19h0M25 19h0M22 20h0M23 20h0M24 20h0","Egypt":"M57 16h0M58 16h0M59 16h0M57 17h0M58 17h0M59 17h0M57 18h0M58 18h0M59 18h0","Saudi Arabia":"M60 16h0M61 16h0M62 16h0M60 17h0M61 17h0M62 17h0M63 17h0M61 18h0M62 18h0M63 18h0M64 18h0M61 19h0M62 19h0M63 19h0M64 19h0","Nepal":"M72 16h0","Mauritania":"M47 17h0M46 18h0M47 18h0M45 19h0M46 19h0M47 19h0M45 20h0M46 20h0M47 20h0","Bangladesh":"M74 17h0M75 18h0","Myanmar":"M76 17h0M76 18h0M77 18h0M76 19h0M76 20h0M77 21h0","Cuba":"M27 18h0","Mali":"M48 18h0M49 18h0M48 19h0M49 19h0M50 19h0M48 20h0M49 20h0M50 20h0M47 21h0M48 21h0","Niger":"M53 18h0M52 19h0M53 19h0M51 20h0M52 20h0M53 20h0M50 21h0M52 21h0M53 21h0","Chad":"M54 18h0M54 19h0M55 19h0M56 19h0M54 20h0M55 20h0M56 20h0M54 21h0M55 21h0M54 22h0M55 22h0","Oman":"M65 18h0M65 19h0","Vietnam":"M79 18h0M79 22h0","Taiwan":"M83 18h0","Sudan":"M57 19h0M58 19h0M59 19h0M57 20h0M58 20h0M59 20h0M56 21h0M57 21h0M58 21h0M59 21h0M56 22h0M57 22h0M58 22h0M59 22h0","Thailand":"M77 19h0M77 20h0M78 20h0M77 22h0","Laos":"M78 19h0M79 20h0","Eritrea":"M60 20h0M61 21h0","Yemen":"M62 20h0M63 20h0M64 20h0M62 21h0","Philippines":"M83 20h0","El Salvador":"M25 21h0","Nicaragua":"M26 21h0","Gambia":"M45 21h0","Senegal":"M46 21h0","Burkina Faso":"M49 21h0M48 22h0","Nigeria":"M51 21h0M51 22h0M52 22h0M53 22h0M51 23h0M52 23h0","Ethiopia":"M60 21h0M60 22h0M61 22h0M59 23h0M60 23h0M61 23h0M62 23h0M60 24h0M61 24h0","Cambodia":"M78 21h0M79 21h0","Costa Rica":"M26 22h0","Colombia":"M29 22h0M28 23h0M29 23h0M28 24h0M29 24h0M30 24h0M28 25h0M29 25h0M30 25h0M30 26h0","Venezuela":"M30 22h0M31 22h0M32 22h0M30 23h0M31 23h0M32 23h0M31 24h0M32 24h0M31 25h0","Guinea":"M46 22h0M47 22h0M47 23h0","Ghana":"M49 22h0M49 23h0","Benin":"M50 22h0M50 23h0","Somaliland":"M62 22h0M63 22h0","Guyana":"M33 23h0M33 24h0","Côte d'Ivoire":"M48 23h0","Cameroon":"M53 23h0M52 24h0M53 24h0","Central African Rep.":"M54 23h0M55 23h0M56 23h0M54 24h0","S. Sudan":"M57 23h0M58 23h0M58 24h0","Somalia":"M63 23h0M62 24h0M61 25h0","Sri Lanka":"M72 23h0","Suriname":"M34 24h0","Dem. Rep. Congo":"M55 24h0M56 24h0M57 24h0M55 25h0M56 25h0M57 25h0M55 26h0M56 26h0M57 26h0M53 27h0M54 27h0M55 27h0M56 27h0M57 27h0M56 28h0M57 28h0M58 28h0M57 29h0","Kenya":"M59 24h0M60 25h0M60 26h0","Malaysia":"M78 24h0","Indonesia":"M82 24h0M77 25h0M80 25h0M81 25h0M82 25h0M85 25h0M78 26h0M81 26h0M83 26h0M88 26h0M88 27h0M81 28h0M88 28h0","Brazil":"M32 25h0M33 25h0M34 25h0M35 25h0M31 26h0M32 26h0M33 26h0M34 26h0M35 26h0M36 26h0M37 26h0M30 27h0M31 27h0M32 27h0M33 27h0M34 27h0M35 27h0M36 27h0M37 27h0M38 27h0M39 27h0M30 28h0M31 28h0M32 28h0M33 28h0M34 28h0M35 28h0M36 28h0M37 28h0M38 28h0M39 28h0M32 29h0M33 29h0M34 29h0M35 29h0M36 29h0M37 29h0M38 29h0M39 29h0M33 30h0M34 30h0M35 30h0M36 30h0M37 30h0M38 30h0M34 31h0M35 31h0M36 31h0M37 31h0M38 31h0M34 32h0M35 32h0M36 32h0M37 32h0M38 32h0M35 33h0M36 33h0M35 34h0M34 35h0M35 35h0","Gabon":"M53 25h0","Congo":"M54 25h0M53 26h0M54 26h0","Uganda":"M58 25h0M59 25h0","Ecuador":"M28 26h0","Peru":"M29 26h0M27 27h0M28 27h0M29 27h0M28 28h0M29 28h0M28 29h0M29 29h0M30 29h0M29 30h0M30 30h0M30 31h0","Rwanda":"M58 26h0","Tanzania":"M59 26h0M58 27h0M59 27h0M60 27h0M59 28h0M60 28h0M60 29h0","Papua New Guinea":"M89 27h0M89 28h0","Angola":"M54 28h0M55 28h0M54 29h0M55 29h0M56 29h0M53 30h0M54 30h0M55 30h0M54 31h0M55 31h0","Solomon Is.":"M93 28h0","Bolivia":"M31 29h0M31 30h0M32 30h0M31 31h0M32 31h0M33 31h0M31 32h0M32 32h0","Zambia":"M58 29h0M56 30h0M57 30h0M58 30h0M56 31h0M57 31h0","Malawi":"M59 29h0M59 30h0","Australia":"M89 29h0M86 30h0M87 30h0M89 30h0M84 31h0M85 31h0M86 31h0M87 31h0M88 31h0M89 31h0M90 31h0M83 32h0M84 32h0M85 32h0M86 32h0M87 32h0M88 32h0M89 32h0M90 32h0M82 33h0M83 33h0M84 33h0M85 33h0M86 33h0M87 33h0M88 33h0M89 33h0M90 33h0M91 33h0M82 34h0M83 34h0M84 34h0M85 34h0M86 34h0M87 34h0M88 34h0M89 34h0M90 34h0M91 34h0M92 34h0M82 35h0M83 35h0M84 35h0M85 35h0M86 35h0M87 35h0M88 35h0M89 35h0M90 35h0M91 35h0M92 35h0M82 36h0M83 36h0M84 36h0M87 36h0M88 36h0M89 36h0M90 36h0M91 36h0M89 37h0M90 37h0M91 37h0M90 39h0","Mozambique":"M60 30h0M59 31h0M60 31h0M59 32h0M59 33h0","Madagascar":"M63 30h0M62 31h0M63 31h0M62 32h0M63 32h0M62 33h0","Namibia":"M53 31h0M54 32h0M55 32h0M54 33h0M55 33h0M54 34h0M55 34h0","Zimbabwe":"M58 31h0M58 32h0","Fiji":"M99 31h0","Paraguay":"M33 32h0M33 33h0M34 33h0M34 34h0","Botswana":"M56 32h0M57 32h0M56 33h0M57 33h0","Chile":"M30 33h0M30 34h0M30 35h0M30 36h0M29 39h0M29 40h0M29 41h0M29 42h0M30 43h0","Argentina":"M31 33h0M32 33h0M31 34h0M32 34h0M33 34h0M31 35h0M32 35h0M33 35h0M31 36h0M32 36h0M33 36h0M30 37h0M31 37h0M32 37h0M33 37h0M30 38h0M31 38h0M32 38h0M30 39h0M31 39h0M30 40h0M31 40h0M30 41h0M31 41h0M30 42h0M31 43h0","South Africa":"M58 33h0M56 34h0M57 34h0M58 34h0M55 35h0M56 35h0M57 35h0M58 35h0M55 36h0M56 36h0M57 36h0","Uruguay":"M34 36h0","New Zealand":"M98 38h0M96 40h0"};

  if (document.getElementById("zaya-popup")) return;
  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap";
  document.head.appendChild(font);

  var host = document.createElement("div");
  host.id = "zaya-popup";
  var root = host.attachShadow({ mode: "open" });
  var paths = "";
  Object.keys(MAP).forEach(function (name) {
    var on = COUNTRIES.indexOf(name) > -1;
    var x = +MAP[name].slice(1).split(" ")[0];
    paths += '<path d="' + MAP[name] + '"' + (on ? ' class="on"' : ' style="animation-delay:' + Math.round(Math.abs(x - 71) * 18) + 'ms"') + "/>";
  });

  root.innerHTML = `
<style>
*{box-sizing:border-box;margin:0;padding:0}
.bg{position:fixed;inset:0;z-index:99999;display:flex;padding:16px;overflow:auto;background:rgba(3,7,20,.78);backdrop-filter:blur(8px);font-family:Outfit,system-ui,sans-serif}
.card{position:relative;margin:auto;width:100%;max-width:560px;border-radius:28px;overflow:hidden;background:#07102a;color:#fff;border:1px solid #23325f;text-align:center;animation:in .4s ease both}
.top{padding:36px 24px 0}
.num{color:#ff6a00;font-size:clamp(64px,18vw,92px);font-weight:800;line-height:.9;letter-spacing:-3px;font-variant-numeric:tabular-nums}
.sub{font-size:22px;font-weight:600;margin-top:8px}
.body{padding:18px 24px 24px}
h2{font-size:26px;line-height:1.2;font-weight:800}
.map{display:block;width:100%;margin:18px 0 14px;fill:none;stroke:#35549c;stroke-width:.68;stroke-linecap:round}
.map path{animation:wave .8s ease both}
.map .on{stroke:#ff6a00;stroke-width:.95;animation:none}
p{color:#b9c4e0;font-size:16px;line-height:1.55}
a{display:block;margin-top:22px;padding:15px;border-radius:14px;background:#ff6a00;color:#160800;font-weight:800;font-size:17px;text-decoration:none}
a:hover{background:#ff8126}
button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}
.x{position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;background:#152247;color:#fff;font-size:22px}
.later{margin-top:14px;color:#b9c4e0;font-size:15px;padding:4px 10px}
a:focus-visible,button:focus-visible{outline:3px solid #5b9dff;outline-offset:2px}
@keyframes in{from{opacity:0;transform:scale(.94)}}
@keyframes wave{0%{opacity:.15}50%{stroke:#8fbcff}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<div class="bg">
  <div class="card" role="dialog" aria-modal="true" aria-labelledby="t">
    <button class="x" aria-label="Close">&times;</button>
    <div class="top">
      <div class="num" aria-label="1000 plus">1,000+</div>
      <div class="sub">installs of AI ZAYA</div>
    </div>
    <div class="body">
      <h2 id="t">Now in 46 countries</h2>
      <svg class="map" viewBox="-1 -1 101 45" role="img" aria-label="World map">${paths}</svg>
      <p>Thank you for learning and building with us. Get your AI assistant for coding, instant queries and daily automation.</p>
      <a href="${PLAY_URL}" target="_blank" rel="noopener">Get it on Google Play</a>
      <button class="later">Maybe later</button>
    </div>
  </div>
</div>`;

  var last = document.activeElement;
  var oldOverflow = document.body.style.overflow;
  function close() {
    host.remove();
    document.body.style.overflow = oldOverflow;
    document.removeEventListener("keydown", key);
    if (last && last.focus) last.focus();
  }
  function key(e) { if (e.key === "Escape") close(); }

  document.body.appendChild(host);
  document.body.style.overflow = "hidden";
  document.addEventListener("keydown", key);
  root.querySelector(".x").onclick = close;
  root.querySelector(".later").onclick = close;
  root.querySelector(".bg").onclick = function (e) { if (e.target === this) close(); };
  root.querySelector(".x").focus();

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var num = root.querySelector(".num"), start;
    requestAnimationFrame(function step(t) {
      start = start || t;
      var p = Math.min((t - start) / 1200, 1);
      num.textContent = Math.round(1000 * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US") + "+";
      if (p < 1) requestAnimationFrame(step);
    });
  }
})();
