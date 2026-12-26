/** An iPhone or iPad, in any browser or as the installed app. (iPads can call themselves Macs, but Macs have no touch screen.) */
export const onIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
